'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

const KEY = 'handy.focus.v1';
const AWAY_LIMIT = 20000; // leaving the tab longer than this withers the plant
const DURATIONS = [15, 25, 45, 60];
const plantFor = m => (m < 20 ? '🌱' : m < 35 ? '🌷' : m < 50 ? '🌳' : '🌲');
const dayKey = t => new Date(t).toDateString();
const fmt = ms => { const s = Math.max(0, Math.ceil(ms / 1000)); return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; };

function streak(history) {
  const days = new Set(history.filter(h => h.ok).map(h => dayKey(h.at)));
  let n = 0; const d = new Date();
  if (!days.has(d.toDateString())) d.setDate(d.getDate() - 1); // today may not be done yet
  while (days.has(d.toDateString())) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

export default function FocusGarden() {
  const [state, setState] = useState({ history: [], active: null, forgiving: false });
  const [loaded, setLoaded] = useState(false);
  const [task, setTask] = useState('');
  const [mins, setMins] = useState(25);
  const [now, setNow] = useState(Date.now());
  const [msg, setMsg] = useState('');
  const hiddenAt = useRef(null);

  useEffect(() => {
    // Phone-friendly mode defaults on for touch devices, where locking the screen hides the tab.
    const touch = window.matchMedia?.('(pointer: coarse)').matches ?? false;
    try {
      const s = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (s) setState({ forgiving: touch, ...s });
      else setState(x => ({ ...x, forgiving: touch }));
    } catch {}
    setLoaded(true);
  }, []);
  useEffect(() => { if (loaded) localStorage.setItem(KEY, JSON.stringify(state)); }, [state, loaded]);

  const { history, active, forgiving } = state;

  const finish = (ok, reason) => {
    setState(s => s.active ? {
      ...s,
      history: [...s.history, { id: crypto.randomUUID(), task: s.active.task, mins: s.active.mins, at: Date.now(), ok }],
      active: null,
    } : s);
    setMsg(ok ? 'Session complete. A new plant has grown 🎉' : reason || 'Session ended. The plant withered 🥀');
  };

  // tick + completion
  useEffect(() => {
    if (!active) return;
    const id = setInterval(() => {
      setNow(Date.now());
      if (Date.now() >= active.endAt) finish(true);
    }, 500);
    return () => clearInterval(id);
  }, [active]);

  // leaving the tab too long withers the plant
  useEffect(() => {
    const onVis = () => {
      if (!active) return;
      if (document.hidden) hiddenAt.current = Date.now();
      else if (hiddenAt.current) {
        const away = Date.now() - hiddenAt.current; hiddenAt.current = null;
        if (Date.now() >= active.endAt) finish(true);
        else if (!forgiving && away > AWAY_LIMIT) finish(false, `You were away for ${Math.round(away / 1000)}s. The plant withered 🥀`);
      }
    };
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, [active, forgiving]);

  // keep the screen awake during a session (supported browsers only)
  useEffect(() => {
    if (!active || !('wakeLock' in navigator)) return;
    let lock;
    const get = async () => { try { lock = await navigator.wakeLock.request('screen'); } catch {} };
    const onVis = () => { if (!document.hidden) get(); };
    get(); document.addEventListener('visibilitychange', onVis);
    return () => { document.removeEventListener('visibilitychange', onVis); lock?.release?.(); };
  }, [active]);

  useEffect(() => {
    document.title = active ? `${fmt(active.endAt - now)} · Focus` : 'Handy – everyday tools for the family';
  }, [active, now]);

  const start = () => {
    setMsg('');
    setState(s => ({ ...s, active: { task: task.trim() || 'Focus session', mins, endAt: Date.now() + mins * 60000 } }));
    setNow(Date.now());
  };

  const today = history.filter(h => h.ok && dayKey(h.at) === dayKey(Date.now()));
  const todayMins = today.reduce((s, h) => s + h.mins, 0);
  const totalMins = history.filter(h => h.ok).reduce((s, h) => s + h.mins, 0);
  const garden = [...history].reverse().slice(0, 60);
  const pct = active ? Math.min(100, ((now - (active.endAt - active.mins * 60000)) / (active.mins * 60000)) * 100) : 0;
  const stage = pct < 25 ? '🌰' : pct < 55 ? '🌱' : pct < 85 ? '🌿' : plantFor(active?.mins || 25);

  return (
    <>
      <Link href="/">← All tools</Link>
      <h1>🌱 Focus garden</h1>
      <p className="sub">Pick one thing, set a timer and stay focused. Finish and a plant grows. In strict mode, leaving this tab for too long withers it. The screen stays awake during a session where your browser allows it.</p>

      <div className="cols"><div>
      {active ? (
        <div className="step center">
          <div className="big">{stage}</div>
          <div className="clock">{fmt(active.endAt - now)}</div>
          <p>{active.task}</p>
          <div className="progress"><i style={{ width: `${pct}%` }} /></div>
          <div className="row" style={{ justifyContent: 'center' }}>
            <button onClick={() => confirm('Give up? The plant will wither.') && finish(false, 'You gave up. The plant withered 🥀')}>Give up</button>
          </div>
        </div>
      ) : (
        <div className="step">
          {msg && <p><strong>{msg}</strong></p>}
          <input value={task} onChange={e => setTask(e.target.value)} placeholder="What will you focus on?" style={{ width: '100%' }} />
          <div className="row">
            {DURATIONS.map(d => <button key={d} className={d === mins ? 'primary' : ''} onClick={() => setMins(d)}>{d} min {plantFor(d)}</button>)}
          </div>
          <label className="check">
            <input type="checkbox" checked={!!forgiving} onChange={e => setState(s => ({ ...s, forgiving: e.target.checked }))} />
            Phone-friendly: don't wither the plant if I leave this tab or lock the screen
          </label>
          <div className="row"><button className="good" onClick={start}>Plant and start</button></div>
        </div>
      )}

      </div><div>
      <div className="stats">
        <div><b>{todayMins}</b><span>focused min today</span></div>
        <div><b>{streak(history)}🔥</b><span>day streak</span></div>
        <div><b>{Math.round(totalMins / 60 * 10) / 10}</b><span>total hours</span></div>
        <div><b>{history.filter(h => h.ok).length}</b><span>plants grown</span></div>
      </div>

      <div className="step">
        <h2>Your garden</h2>
        {garden.length === 0 ? <p className="sub">Nothing planted yet. Start your first session.</p> : (
          <div className="garden">
            {garden.map(h => <span key={h.id} title={`${h.task} · ${h.mins} min · ${new Date(h.at).toLocaleString()}`}>{h.ok ? plantFor(h.mins) : '🥀'}</span>)}
          </div>
        )}
        {history.length > 0 && <button onClick={() => confirm('Clear your whole garden?') && setState(s => ({ ...s, history: [], active: null }))}>Clear garden</button>}
      </div>
      </div></div>
      <p className="sub">Tip: keep this tab open. Your session survives a page refresh. Data stays in this browser.</p>
    </>
  );
}
