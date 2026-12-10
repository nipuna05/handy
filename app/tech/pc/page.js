'use client';

import { useState } from 'react';
import Link from 'next/link';
import { GUIDES } from '../../lib/pcGuides';

export default function FixMyPC() {
  const [guide, setGuide] = useState(null);
  const [i, setI] = useState(0);
  const [tried, setTried] = useState([]);
  const [fixed, setFixed] = useState(false);
  const [copied, setCopied] = useState(false);

  const reset = () => { setGuide(null); setI(0); setTried([]); setFixed(false); setCopied(false); };
  const done = guide && (fixed || i >= guide.steps.length);

  const answer = ok => {
    setTried(t => [...t, guide.steps[i].t]);
    if (ok) setFixed(true); else setI(i + 1);
  };

  const summary = () => guide ? [
    `Problem: ${guide.title}`,
    `Result: ${fixed ? 'Fixed' : 'Not fixed. Needs IT help'}`,
    `Steps already tried (${tried.length}):`,
    ...tried.map((t, n) => `${n + 1}. ${t}`),
    `Date: ${new Date().toLocaleString()}`,
  ].join('\n') : '';

  const copy = async () => { await navigator.clipboard.writeText(summary()); setCopied(true); };

  if (!guide) return (
    <>
      <Link href="/">← All tools</Link>
      <h1>🛠️ Fix-my-PC guide</h1>
      <p className="sub">What is going wrong? Pick the closest match. These steps are for <b>Windows 10 and 11</b>. Stop and ask a professional if you are unsure, or if the PC has important data you cannot lose.</p>
      <div className="grid">
        {GUIDES.map(g => (
          <button key={g.id} className="card" style={{ textAlign: 'left' }} onClick={() => setGuide(g)}>
            <div className="ico">{g.icon}</div><h3>{g.title}</h3><p>{g.steps.length} steps</p>
          </button>
        ))}
      </div>
    </>
  );

  if (done) return (
    <>
      <h1>{fixed ? '🎉 Glad it is fixed!' : '🙋 Time to ask IT'}</h1>
      <p className="sub">{fixed ? `Fixed after ${tried.length} step(s). Here is what worked, in case it comes back.` : 'You tried everything on the list. Send this summary so IT can start from here.'}</p>
      <textarea readOnly rows={Math.min(14, tried.length + 5)} value={summary()} />
      <div className="row">
        <button className="primary" onClick={copy}>{copied ? 'Copied ✔' : 'Copy summary'}</button>
        <button onClick={reset}>Fix something else</button>
      </div>
    </>
  );

  const s = guide.steps[i];
  return (
    <>
      <button onClick={reset}>← Start over</button>
      <h1>{guide.icon} {guide.title}</h1>
      <div className="progress"><i style={{ width: `${(i / guide.steps.length) * 100}%` }} /></div>
      <div className="step">
        <p className="sub">Step {i + 1} of {guide.steps.length}</p>
        <h2>{s.t}</h2>
        <p>{s.d}</p>
        <div className="row">
          <button className="good" onClick={() => answer(true)}>✔ That fixed it</button>
          <button onClick={() => answer(false)}>Still broken → next step</button>
        </div>
      </div>
    </>
  );
}
