'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { SCENES } from '../lib/safeScenes';

const KEY = 'handy.safe.v1';
const ROUND = 8;
const shuffle = a => { const r = [...a]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
const rank = s => (s === ROUND ? ['🏆', 'Internet Safety Champion!'] : s >= 6 ? ['🥈', 'Super Safe Explorer!'] : s >= 4 ? ['🥉', 'Good start, keep practising!'] : ['🌱', 'Every explorer starts somewhere. Try again!']);

export default function SafeExplorer() {
  const [phase, setPhase] = useState('intro'); // intro | play | end
  const [deck, setDeck] = useState([]);
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);

  useEffect(() => { try { setBest(+localStorage.getItem(KEY) || 0); } catch {} }, []);

  const scene = deck[i];
  const options = useMemo(() => (scene ? shuffle(scene.options) : []), [scene]);

  const begin = () => {
    setDeck(shuffle(SCENES).slice(0, ROUND)); setI(0); setScore(0); setPicked(null); setPhase('play');
  };
  const choose = o => {
    if (picked) return;
    setPicked(o); if (o.ok) setScore(s => s + 1);
  };
  const next = () => {
    if (i + 1 >= deck.length) {
      const final = score; // score already counted when chosen
      if (final > best) { setBest(final); localStorage.setItem(KEY, String(final)); }
      setPhase('end');
    } else { setI(i + 1); setPicked(null); }
  };

  // desktop keyboard: 1 / 2 / 3 to answer, Enter to continue
  useEffect(() => {
    if (phase !== 'play') return;
    const onKey = e => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (!picked && /^[1-9]$/.test(e.key) && options[+e.key - 1]) choose(options[+e.key - 1]);
      else if (picked && e.key === 'Enter') { e.preventDefault(); next(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  if (phase === 'intro') return (
    <>
      <Link href="/">← All tools</Link>
      <h1>🧭 Safe-internet explorer</h1>
      <p className="sub">Meet pretend websites, pop-ups and messages. Decide what to do. Nobody gets hurt, and you learn the tricks.</p>
      <div className="step center">
        <div className="big">🧭</div>
        <p>You will see {ROUND} scenes. Pick the safest choice each time.</p>
        {best > 0 && <p>Your best score: <b>{best} / {ROUND}</b></p>}
        <button className="good big-btn" onClick={begin}>Start exploring</button>
      </div>
      <p className="sub">For parents: all sites and names are made up. Nothing is sent anywhere. Sit with younger children and talk about each answer.</p>
    </>
  );

  if (phase === 'end') {
    const [medal, title] = rank(score);
    return (
      <>
        <div className="step center">
          <div className="big">{medal}</div>
          <h1>{title}</h1>
          <p>You got <b>{score} out of {ROUND}</b> right.</p>
          <div className="row" style={{ justifyContent: 'center' }}>
            <button className="good big-btn" onClick={begin}>Play again</button>
            <Link href="/" className="btn">All tools</Link>
          </div>
        </div>
        <div className="step">
          <h2>👪 Note for grown-ups</h2>
          <ul>
            <li>Tell your child they will <b>never be in trouble</b> for telling you about something odd online.</li>
            <li>Keep devices in shared spaces for younger children.</li>
            <li>Agree on a rule: never share name, school, address, photos or passwords online.</li>
            <li>If a child meets something upsetting, save a screenshot, block the sender and report it on the app or site.</li>
          </ul>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="progress"><i style={{ width: `${(i / deck.length) * 100}%` }} /></div>
      <p className="sub">Scene {i + 1} of {deck.length} · Score {score}</p>

      <div className="mock">
        {scene.kind === 'page' ? (
          <>
            <div className="mock-bar"><span>🔒?</span><span className="mock-url">{scene.url}</span></div>
            <div className="mock-body"><h2>{scene.title}</h2><p>{scene.body}</p></div>
          </>
        ) : (
          <>
            <div className="mock-bar"><span>💬</span><span className="mock-url">From: {scene.from}</span></div>
            <div className="mock-body"><p className="bubble">{scene.body}</p></div>
          </>
        )}
      </div>

      <h2>What do you do?</h2>
      {options.map((o, n) => (
        <button key={o.t} className={`choice ${picked ? (o.ok ? 'right' : picked === o ? 'wrong' : 'dim') : ''}`} onClick={() => choose(o)}><span className="key">{n + 1}</span> {o.t}</button>
      ))}
      {!picked && <p className="sub kbd">Tip: on a keyboard, press {options.map((_, n) => n + 1).join(', ')} to answer.</p>}

      {picked && (
        <div className="step">
          <h2>{picked.ok ? '✅ Great choice!' : '❌ Not quite.'}</h2>
          <p>{picked.why}</p>
          {!picked.ok && <p><b>Safer choice:</b> {scene.options.find(o => o.ok).t}.</p>}
          <p>💡 <i>{scene.tip}</i></p>
          <button className="primary big-btn" onClick={next}>{i + 1 >= deck.length ? 'See my result' : 'Next scene →'}</button>
        </div>
      )}
    </>
  );
}
