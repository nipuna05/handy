'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { testLatency, testDownload, rate, uses, advice } from '../../lib/wifi';

const KEY = 'handy.wifi.rooms.v1';
const LABEL = { 3: ['Good', '🟢'], 2: ['OK', '🟡'], 1: ['Poor', '🔴'] };

export default function WifiDoctor() {
  const [busy, setBusy] = useState('');
  const [live, setLive] = useState(null);
  const [res, setRes] = useState(null);
  const [error, setError] = useState('');
  const [room, setRoom] = useState('');
  const [log, setLog] = useState([]);
  const [quick, setQuick] = useState(false);
  const [cellular, setCellular] = useState(false);

  useEffect(() => {
    try { setLog(JSON.parse(localStorage.getItem(KEY) || '[]')); } catch {}
    const c = navigator.connection; // Chrome/Android only
    if (c && (c.type === 'cellular' || c.saveData)) { setCellular(true); setQuick(true); }
  }, []);
  const persist = l => { setLog(l); localStorage.setItem(KEY, JSON.stringify(l)); };

  async function run() {
    setError(''); setRes(null); setLive(null);
    if (!navigator.onLine) return setError('This device says it is offline. Fix that first, then test.');
    setBusy('Checking response time…');
    const lat = await testLatency(6);
    if (!lat.ok) { setBusy(''); return setError('Could not reach the test server. The internet may be down. Try the Fix-my-PC "No internet" guide.'); }
    setBusy('Measuring download speed (up to 8 seconds)…');
    const dl = await testDownload(m => setLive(Math.round(m * 10) / 10), quick ? 4_000_000 : 12_000_000);
    setBusy(''); setLive(null);
    if (!dl.ok) return setError('Speed test could not download data. Try again in a moment.');
    setRes({ ...lat, mbps: dl.mbps });
  }

  function save() {
    if (!room.trim() || !res) return;
    persist([...log.filter(r => r.room.toLowerCase() !== room.trim().toLowerCase()), { room: room.trim(), at: Date.now(), ...res }]);
    setRoom('');
  }

  const score = res && rate(res);
  const best = log.length ? log.reduce((a, b) => (b.mbps > a.mbps ? b : a)) : null;
  const worst = log.length ? log.reduce((a, b) => (b.mbps < a.mbps ? b : a)) : null;
  const max = Math.max(1, ...log.map(r => r.mbps));

  return (
    <>
      <Link href="/">← All tools</Link>
      <h1>📶 Home Wi-Fi doctor</h1>
      <p className="sub">Stand where you use the internet and run the test. Repeat in other rooms to find the weak spots.</p>

      <div className="cols"><div>
      <div className="step">
        <label className="check">
          <input type="checkbox" checked={quick} onChange={e => setQuick(e.target.checked)} />
          Quick test (uses about 4 MB instead of up to 12 MB)
        </label>
        <p className="sub" style={{ margin: '6px 0 0' }}>
          {cellular ? '📱 You look to be on mobile data, so Quick test is on. ' : ''}
          Each test downloads sample data, so use Wi-Fi if you have a limited mobile plan. Turn off any VPN for an honest result.
        </p>
      </div>
      <div className="row">
        <button className="primary" disabled={!!busy} onClick={run}>{busy ? 'Testing…' : res ? 'Test again' : 'Start test'}</button>
      </div>
      {busy && <div className="step"><strong>{busy}</strong>{live != null && <p>{live} Mbps so far</p>}</div>}
      {error && <div className="step">⚠️ {error}</div>}

      {res && (
        <div className="step">
          <h2>{LABEL[score][1]} {LABEL[score][0]} connection</h2>
          <div className="stats">
            <div><b>{res.mbps}</b><span>Mbps download</span></div>
            <div><b>{res.ms}</b><span>ms response</span></div>
            <div><b>{res.jitter}</b><span>ms jitter</span></div>
            <div><b>{res.lossPct}%</b><span>lost</span></div>
          </div>
          <h3>What it can handle</h3>
          <ul className="uses">{uses(res).map(([n, ok]) => <li key={n}>{ok ? '✅' : '❌'} {n}</li>)}</ul>
          <h3>What to try</h3>
          <ul>{advice(res).map(a => <li key={a}>{a}</li>)}</ul>
          <h3>Save for this room</h3>
          <div className="row">
            <input value={room} onChange={e => setRoom(e.target.value)} placeholder="Room name (e.g. Bedroom)" onKeyDown={e => e.key === 'Enter' && save()} />
            <button onClick={save} disabled={!room.trim()}>Save</button>
          </div>
        </div>
      )}

      </div>
      {log.length > 0 && (
        <div className="step">
          <h2>Room log</h2>
          {[...log].sort((a, b) => b.mbps - a.mbps).map(r => (
            <div key={r.room} className="bar-row">
              <span>{r.room}</span>
              <div className="bar"><i style={{ width: `${(r.mbps / max) * 100}%` }} /></div>
              <span>{r.mbps} Mbps · {r.ms} ms</span>
            </div>
          ))}
          {log.length > 1 && best !== worst && (
            <p>Best: <b>{best.room}</b>. Weakest: <b>{worst.room}</b> ({Math.round((1 - worst.mbps / best.mbps) * 100)}% slower).
              {worst.mbps < best.mbps * 0.5 && ' That is a big gap. Try moving the router to a more central, higher spot, or add a mesh or extender near the weak room.'}</p>
          )}
          <button onClick={() => confirm('Clear all saved rooms?') && persist([])}>Clear log</button>
        </div>
      )}
      </div>
      <p className="sub">Privacy: the test downloads sample data from Cloudflare's public speed server. Your results stay in this browser.</p>
    </>
  );
}
