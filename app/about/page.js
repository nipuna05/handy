'use client';

import { useState } from 'react';
import Link from 'next/link';

const PREFIX = 'handy.';
const mine = () => Object.keys(localStorage).filter(k => k.startsWith(PREFIX));

export default function About() {
  const [note, setNote] = useState('');

  function exportAll() {
    const data = {};
    mine().forEach(k => { data[k] = localStorage.getItem(k); });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify({ app: 'handy', version: 1, data }, null, 2)], { type: 'application/json' }));
    a.download = `handy-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setNote(`Saved a backup of ${Object.keys(data).length} item(s).`);
  }

  async function importAll(e) {
    const file = e.target.files[0]; e.target.value = '';
    if (!file) return;
    try {
      const j = JSON.parse(await file.text());
      if (j.app !== 'handy' || typeof j.data !== 'object') throw 0;
      const keys = Object.keys(j.data).filter(k => k.startsWith(PREFIX) && typeof j.data[k] === 'string');
      if (!keys.length) throw 0;
      if (!confirm(`Restore ${keys.length} saved item(s)? This replaces what is on this device for those tools.`)) return;
      keys.forEach(k => { JSON.parse(j.data[k]); localStorage.setItem(k, j.data[k]); });
      setNote('Restored. Open each tool to see your saved data.');
    } catch { setNote('That file is not a valid Handy backup.'); }
  }

  function clearAll() {
    if (!confirm('Delete everything Handy saved on this device? This cannot be undone.')) return;
    mine().forEach(k => localStorage.removeItem(k));
    setNote('All saved Handy data on this device was deleted.');
  }

  return (
    <>
      <Link href="/">← All tools</Link>
      <h1>About, privacy and your data</h1>

      <div className="step">
        <h2>Privacy</h2>
        <ul>
          <li>Handy has <b>no accounts, no ads and no tracking</b>. It does not collect or send your information anywhere.</li>
          <li>Your stories, garden, Wi-Fi room log and scores are saved <b>only in this browser</b> on this device.</li>
          <li>The Wi-Fi doctor downloads sample data from Cloudflare's public speed server, so Cloudflare can see your IP address, as any website would. It sends none of your saved data.</li>
          <li>The site is hosted on GitHub Pages, which keeps its own standard visit logs.</li>
        </ul>
      </div>

      <div className="step">
        <h2>Your data</h2>
        <p>Saved data lives in one browser. Clearing browser data, using private mode or switching device removes it, so make a backup if you care about it.</p>
        <div className="row">
          <button className="primary" onClick={exportAll}>Download backup</button>
          <label className="btn">Restore from backup<input type="file" accept="application/json" hidden onChange={importAll} /></label>
          <button onClick={clearAll}>Delete all my data</button>
        </div>
        {note && <p><b>{note}</b></p>}
      </div>

      <div className="step">
        <h2>Good to know</h2>
        <ul>
          <li><b>Fix-my-PC guide:</b> written for Windows 10 and 11, in English. It is general advice, not a substitute for a professional.</li>
          <li><b>Wi-Fi doctor:</b> a browser can only measure download speed and response time from your device to a test server. It is an estimate, best used to compare rooms.</li>
          <li><b>Safe-internet explorer:</b> practice scenes for roughly ages 7 to 12. Talk through the answers with your child. All sites and names in it are made up.</li>
          <li><b>Bedtime story builder:</b> stories are assembled from hand-written pieces. Read-aloud uses your device's own voice, which varies.</li>
        </ul>
      </div>
    </>
  );
}
