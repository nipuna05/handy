'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { HEROES, PLACES, THEMES, LENGTHS, WALKS, ENDINGS } from '../lib/storyParts';

const KEY = 'handy.story.v1';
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
  const [speaking, setSpeaking] = useState(false);
  const [canSpeak, setCanSpeak] = useState(false);
  const stopped = useRef(false);

  useEffect(() => {
    try { setFavs(JSON.parse(localStorage.getItem(KEY) || '[]')); } catch {}
    setCanSpeak('speechSynthesis' in window);
    return () => window.speechSynthesis?.cancel();
  }, []);
  const saveFavs = f => { setFavs(f); localStorage.setItem(KEY, JSON.stringify(f)); };
  const set = k => v => setOpt(o => ({ ...o, [k]: v }));

  const make = o => { stop(); const n = o.name.trim() || HEROES[o.hero].defName; setStory({ opt: o, title: `${n} the ${HEROES[o.hero].noun}`, paras: build({ ...o, name: n }) }); };
  const stop = () => { stopped.current = true; window.speechSynthesis?.cancel(); setSpeaking(false); };

  function read() {
    if (!canSpeak || !story) return;
    stopped.current = false; setSpeaking(true);
    const synth = window.speechSynthesis; synth.cancel();
    const lines = story.paras.join('\n\n').split(/\n+/).filter(Boolean);
    lines.forEach((text, n) => {
      const u = new SpeechSynthesisUtterance(text);
      u.rate = 0.82; u.pitch = 0.95;
      if (n === lines.length - 1) u.onend = () => setSpeaking(false);
      u.onerror = () => setSpeaking(false);
      synth.speak(u);
    });
  }

  const save = () => {
    if (!story || favs.some(f => f.paras.join() === story.paras.join())) return;
    saveFavs([{ id: crypto.randomUUID(), at: Date.now(), ...story }, ...favs].slice(0, 20));
  };

  if (story) return (
    <div className="night">
      <button onClick={() => { stop(); setStory(null); }}>← New story</button>
      <h1>🌙 {story.title}</h1>
      <div className="story">{story.paras.map((p, n) => <p key={n}>{p.split('\n\n').map((s, m) => <span key={m}>{s}<br /><br /></span>)}</p>)}</div>
      <div className="row">
        {canSpeak && (speaking
          ? <button onClick={stop}>⏹ Stop reading</button>
          : <button className="primary" onClick={read}>🔊 Read aloud</button>)}
        <button onClick={() => make(story.opt)}>🔀 Another version</button>
        <button onClick={save}>⭐ Save</button>
      </div>
      {!canSpeak && <p className="sub">Read-aloud is not available in this browser.</p>}
    </div>
  );

  return (
    <>
      <Link href="/">← All tools</Link>
      <h1>🌙 Bedtime story builder</h1>
      <p className="sub">Choose the pieces and get a gentle story to settle down with. Works offline, no sign-up.</p>

      <div className="step">
        <h3>Who is the hero called?</h3>
        <input value={opt.name} onChange={e => set('name')(e.target.value)} placeholder={`Your child's name (blank = ${HEROES[opt.hero].defName})`} style={{ width: '100%' }} maxLength={20} />
        <h3>Who is the hero?</h3><Choice items={HEROES} value={opt.hero} onChange={set('hero')} />
        <h3>Where does the story happen?</h3><Choice items={PLACES} value={opt.place} onChange={set('place')} />
        <h3>What is it about?</h3><Choice items={THEMES} value={opt.theme} onChange={set('theme')} />
        <h3>How long?</h3><Choice items={LENGTHS} value={opt.length} onChange={set('length')} />
        <div className="row"><button className="good big-btn" onClick={() => make(opt)}>✨ Tell me a story</button></div>
      </div>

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
