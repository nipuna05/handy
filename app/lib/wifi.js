const HOST = 'https://speed.cloudflare.com/__down';
const nocache = () => `&r=${Math.random().toString(36).slice(2)}`;

const median = a => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length / 2)]; };

// Latency: time tiny requests. Failed requests count as loss.
export async function testLatency(n = 6, onTick) {
  const times = []; let lost = 0;
  for (let i = 0; i < n; i++) {
    const t = performance.now();
    try {
      const ctl = new AbortController(); const to = setTimeout(() => ctl.abort(), 4000);
      await fetch(`${HOST}?bytes=0${nocache()}`, { cache: 'no-store', signal: ctl.signal });
      clearTimeout(to); times.push(performance.now() - t);
    } catch { lost++; }
    onTick?.(i + 1, n);
  }
  if (!times.length) return { ok: false, lost };
  const ms = median(times);
  const jitter = times.slice(1).reduce((s, v, i) => s + Math.abs(v - times[i]), 0) / Math.max(1, times.length - 1);
  return { ok: true, ms: Math.round(ms), jitter: Math.round(jitter), lossPct: Math.round((lost / n) * 100) };
}

// Download: stream up to 12 MB or 8 seconds, whichever comes first.
export async function testDownload(onProgress, bytes = 12_000_000) {
  const cap = 8000;
  const ctl = new AbortController(); const start = performance.now();
  const stop = setTimeout(() => ctl.abort(), cap);
  let got = 0;
  try {
    const res = await fetch(`${HOST}?bytes=${bytes}${nocache()}`, { cache: 'no-store', signal: ctl.signal });
    const reader = res.body.getReader();
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      got += value.length;
      const secs = (performance.now() - start) / 1000;
      onProgress?.(((got * 8) / 1e6) / secs);
    }
  } catch { /* aborted by the time cap: use what we got */ }
  clearTimeout(stop);
  const secs = (performance.now() - start) / 1000;
  if (!got) return { ok: false };
  return { ok: true, mbps: Math.round(((got * 8) / 1e6 / secs) * 10) / 10 };
}

export function rate({ mbps, ms, jitter, lossPct }) {
  let score = 3; // 3 good, 2 ok, 1 poor
  if (mbps < 25) score = Math.min(score, 2);
  if (mbps < 5) score = 1;
  if (ms > 60 || jitter > 25) score = Math.min(score, 2);
  if (ms > 150 || jitter > 60) score = 1;
  if (lossPct >= 17) score = Math.min(score, 2);
  if (lossPct >= 34) score = 1;
  return score;
}

export function uses(r) {
  const v = r.mbps, lag = r.ms <= 60 && r.jitter <= 25 && r.lossPct < 17;
  return [
    ['Browsing and email', v >= 3],
    ['HD video streaming', v >= 8],
    ['4K video streaming', v >= 25],
    ['Video calls', v >= 5 && lag],
    ['Online gaming', v >= 10 && r.ms <= 50 && r.lossPct === 0],
  ];
}

export function advice(r) {
  const out = [];
  if (r.lossPct >= 17 || r.ms > 150) out.push('Many requests are slow or lost. Move closer to the router, or check for thick walls or metal between you and it.');
  if (r.mbps < 5) out.push('Very low speed. Restart the router (unplug 30 seconds), then test again next to it. If it is still low there, the problem is your internet plan or provider.');
  else if (r.mbps < 25) out.push('Speed is modest. Check how many devices are streaming at once, and compare with the plan you pay for.');
  if (r.jitter > 25) out.push('The connection is unstable. Try the 5 GHz network name if your router has one, and keep the router away from microwaves and cordless phones.');
  if (!out.length) out.push('Looks healthy. If one room is weaker, test there and compare in the room log below.');
  return out;
}
