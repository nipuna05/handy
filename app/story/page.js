'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { HEROES, PLACES, THEMES, LENGTHS, WALKS, ENDINGS } from '../lib/storyParts';
import { PRESETS, DEFAULT_CFG, rankVoices, toChunks } from '../lib/storyteller';

const KEY = 'handy.story.v1';
const VKEY = 'handy.story.voice.v1';
const pick = a => a[Math.floor(Math.random() * a.length)];

function build({ name, hero, place, theme, length }) {
  const h = HEROES[hero], p = PLACES[place], t = THEMES[theme];
  const helper = pick(p.helpers), walk = pick(WALKS), end = pick(ENDINGS);
  const src = { open: p.open, wish: `${h.trait} ${t.wish}`, walk, problem: t.problem, solve: t.solve, lesson: t.lesson, sleep: p.sleep, end };
  return LENGTHS[length].paras.map(k =>
    src[k].replaceAll('{name}', name).replaceAll('{hero}', h.noun).replaceAll('{helper}', helper).replaceAll('{place}', p.label));
}

function Choice({ items, value, onChange }) {
  return (
    <div className="row">
      {Object.entries(items).map(([k, v]) => (
        <button key={k} className={k === value ? 'primary' : ''} onClick={() => onChange(k)}>{v.icon ? `${v.icon} ` : ''}{v.label}</button>
      ))}
    </div>
  );
}

export default function StoryBuilder() {
  const [opt, setOpt] = useState({ name: '', hero: 'bunny', place: 'forest', theme: 'kindness', length: 'short' });
  const [story, setStory] = useState(null);
  const [favs, setFavs] = useState([]);
  const [canSpeak, setCanSpeak] = useState(false);
  const [voices, setVoices] = useState([]);
  const [cfg, setCfg] = useState(DEFAULT_CFG);
  const [state, setState] = useState('idle'); // idle | playing | paused
  const [cur, setCur] = useState(-1);
  const token = useRef(0);       // bumping this cancels any running read-through
  const paused = useRef(false);
  const pending = useRef(null);  // chunk index waiting while paused
  const autoStart = useRef(false);

  useEffect(() => {
    try { setFavs(JSON.parse(localStorage.getItem(KEY) || '[]')); } catch {}
    try { setCfg(c => ({ ...c, ...JSON.parse(localStorage.getItem(VKEY) || '{}') })); } catch {}
    if (!('speechSynthesis' in window)) return;
    setCanSpeak(true);
    const synth = window.speechSynthesis;
    const load = () => setVoices(synth.getVoices());
    load(); synth.addEventListener?.('voiceschanged', load);
    return () => { token.current++; synth.cancel(); synth.removeEventListener?.('voiceschanged', load); };
  }, []);

  const ranked = useMemo(() => rankVoices(voices), [voices]);
  const voice = ranked.find(v => v.voiceURI === cfg.voiceURI) || ranked[0] || null;
  const updateCfg = patch => setCfg(c => { const n = { ...c, ...patch }; localStorage.setItem(VKEY, JSON.stringify(n)); return n; });

  const saveFavs = f => { setFavs(f); localStorage.setItem(KEY, JSON.stringify(f)); };
  const set = k => v => setOpt(o => ({ ...o, [k]: v }));

  // ---- storyteller ----
  function stop() {
    token.current++; paused.current = false; pending.current = null;
    window.speechSynthesis?.cancel(); setState('idle'); setCur(-1);
  }

  function speakChunks(chunks, i, my, onDone) {
    if (token.current !== my) return;
    const c = chunks[i];
    if (!c) { setState('idle'); setCur(-1); onDone?.(); return; }
    const u = new SpeechSynthesisUtterance(c.text);
    if (voice) { u.voice = voice; u.lang = voice.lang; }
    u.rate = cfg.rate; u.pitch = cfg.pitch;
    u.onstart = () => setCur(c.para);
    u.onend = () => setTimeout(() => {
      if (token.current !== my) return;
      if (paused.current) { pending.current = () => speakChunks(chunks, i + 1, my, onDone); return; }
      speakChunks(chunks, i + 1, my, onDone);
    }, c.lastInPara ? 1000 : 380); // a longer breath between paragraphs
    u.onerror = e => { if (e.error !== 'interrupted' && e.error !== 'canceled' && token.current === my) { setState('idle'); setCur(-1); } };
    window.speechSynthesis.speak(u);
  }

  function read() {
    if (!canSpeak || !story) return;
    window.speechSynthesis.cancel();
    const my = ++token.current; paused.current = false; pending.current = null;
    setState('playing');
    speakChunks(toChunks(story.paras), 0, my);
  }

  function preview() {
    if (!canSpeak) return;
    stop();
    const u = new SpeechSynthesisUtterance('Hello! Shall we hear a sleepy bedtime story together?');
    if (voice) { u.voice = voice; u.lang = voice.lang; }
    u.rate = cfg.rate; u.pitch = cfg.pitch;
    window.speechSynthesis.speak(u);
  }

  function togglePause() {
    const synth = window.speechSynthesis;
    if (state === 'playing') { paused.current = true; synth.pause(); setState('paused'); }
    else if (state === 'paused') {
      paused.current = false; synth.resume(); setState('playing');
      if (pending.current) { const go = pending.current; pending.current = null; go(); }
    }
  }

  const make = o => {
    stop();
    const n = o.name.trim() || HEROES[o.hero].defName;
    autoStart.current = cfg.auto;
    setStory({ opt: o, title: `${n} the ${HEROES[o.hero].noun}`, paras: build({ ...o, name: n }) });
  };

  // auto-read right after a story is made (the button click counts as the user gesture)
  useEffect(() => { if (story && autoStart.current) { autoStart.current = false; read(); } }, [story]);
  // keep the paragraph being read in view
  useEffect(() => { document.querySelector(`[data-p="${cur}"]`)?.scrollIntoView({ block: 'center', behavior: 'smooth' }); }, [cur]);

  const save = () => {
    if (!story || favs.some(f => f.paras.join() === story.paras.join())) return;
    saveFavs([{ id: crypto.randomUUID(), at: Date.now(), ...story }, ...favs].slice(0, 20));
  };

  const voicePanel = () => !canSpeak ? <p className="sub">Read-aloud is not available in this browser.</p> : (
    <details className="voicebox">
      <summary>🎙️ Storyteller voice</summary>
      <div className="row">
        {Object.entries(PRESETS).map(([k, p]) => (
          <button key={k} className={cfg.rate === p.rate && cfg.pitch === p.pitch ? 'primary' : ''} onClick={() => updateCfg({ rate: p.rate, pitch: p.pitch })}>{p.icon} {p.label}</button>
        ))}
      </div>
      {ranked.length > 0 ? (
        <label className="vrow">Voice
          <select value={voice?.voiceURI || ''} onChange={e => updateCfg({ voiceURI: e.target.value })}>
            {ranked.map(v => <option key={v.voiceURI} value={v.voiceURI}>{v.name} ({v.lang})</option>)}
          </select>
        </label>
      ) : <p className="sub">No voices found yet. Your device may still be loading them.</p>}
      <label className="vrow">Speed
        <input type="range" min="0.5" max="1.2" step="0.05" value={cfg.rate} onChange={e => updateCfg({ rate: +e.target.value })} />
        <span>{cfg.rate.toFixed(2)}×</span>
      </label>
      <label className="vrow">Voice height
        <input type="range" min="0.6" max="1.8" step="0.05" value={cfg.pitch} onChange={e => updateCfg({ pitch: +e.target.value })} />
        <span>{cfg.pitch.toFixed(2)}</span>
      </label>
      <label className="check"><input type="checkbox" checked={cfg.auto} onChange={e => updateCfg({ auto: e.target.checked })} />Start reading automatically when the story appears</label>
      <div className="row"><button onClick={preview}>▶ Hear this voice</button></div>
      <p className="sub">Voices come from your device. For the nicest, friendliest sound pick one with "Natural" or "Online" in the name (Microsoft Edge has several free ones), or a "Google" voice in Chrome.</p>
    </details>
  );

  if (story) return (
    <div className="night">
      <button onClick={() => { stop(); setStory(null); }}>← New story</button>
      <h1>🌙 {story.title}</h1>
      <div className="story">
        {story.paras.map((p, n) => (
          <p key={n} data-p={n} className={n === cur ? 'speaking' : ''}>
            {p.split('\n\n').map((s, m) => <span key={m}>{s}<br /><br /></span>)}
          </p>
        ))}
      </div>
      <div className="row">
        {canSpeak && (state === 'idle'
          ? <button className="primary" onClick={read}>🔊 Read to me</button>
          : <>
              <button className="primary" onClick={togglePause}>{state === 'paused' ? '▶ Continue' : '⏸ Pause'}</button>
              <button onClick={stop}>⏹ Stop</button>
            </>)}
        <button onClick={() => make(story.opt)}>🔀 Another version</button>
        <button onClick={save}>⭐ Save</button>
      </div>
      {voicePanel()}
    </div>
  );

  return (
    <>
      <Link href="/">← All tools</Link>
      <h1>🌙 Bedtime story builder</h1>
      <p className="sub">Choose the pieces and get a gentle story to read or have read to you. Works offline, no sign-up.</p>

      <div className="step">
        <h3>Who is the hero called?</h3>
        <input value={opt.name} onChange={e => set('name')(e.target.value)} placeholder={`Your child's name (blank = ${HEROES[opt.hero].defName})`} style={{ width: '100%' }} maxLength={20} />
        <h3>Who is the hero?</h3><Choice items={HEROES} value={opt.hero} onChange={set('hero')} />
        <h3>Where does the story happen?</h3><Choice items={PLACES} value={opt.place} onChange={set('place')} />
        <h3>What is it about?</h3><Choice items={THEMES} value={opt.theme} onChange={set('theme')} />
        <h3>How long?</h3><Choice items={LENGTHS} value={opt.length} onChange={set('length')} />
        <div className="row"><button className="good big-btn" onClick={() => make(opt)}>✨ Tell me a story</button></div>
      </div>

      <div className="step">{voicePanel()}</div>

      {favs.length > 0 && (
        <div className="step">
          <h2>⭐ Saved stories</h2>
          {favs.map(f => (
            <div key={f.id} className="bar-row" style={{ gridTemplateColumns: '1fr auto auto' }}>
              <span>{f.title} · {new Date(f.at).toLocaleDateString()}</span>
              <button onClick={() => { stop(); setStory(f); }}>Open</button>
              <button onClick={() => saveFavs(favs.filter(x => x.id !== f.id))}>🗑</button>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
