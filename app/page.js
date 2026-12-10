import Link from 'next/link';

const TOOLS = [
  { ico: '🛠️', name: 'Fix-my-PC guide', d: 'Pick a symptom, follow safe steps, send IT a summary.', href: '/tech/pc' },
  { ico: '📶', name: 'Home Wi-Fi doctor', d: 'Find out why the Wi-Fi is slow and what to try.', href: '/tech/wifi' },
  { ico: '🌙', name: 'Bedtime story builder', d: 'Pick a hero, a place and a mood. Get a short story.', href: '/story' },
  { ico: '🧭', name: 'Safe-internet explorer', d: 'Kids practise spotting what is safe to click.', href: '/safe' },
  { ico: '🌱', name: 'Focus garden', d: 'Stay on task and watch your garden grow.', href: '/focus' },
];

export default function Home() {
  return (
    <>
      <h1>Handy</h1>
      <p className="sub">Small everyday tools for the whole family: tech help, kids, and focus.</p>
      <div className="grid">
        {TOOLS.map(t => t.href ? (
          <Link key={t.name} href={t.href} className="card">
            <div className="ico">{t.ico}</div><h3>{t.name}</h3><p>{t.d}</p>
          </Link>
        ) : (
          <div key={t.name} className="card soon">
            <div className="ico">{t.ico}</div><h3>{t.name}<span className="badge">soon</span></h3><p>{t.d}</p>
          </div>
        ))}
      </div>
    </>
  );
}
