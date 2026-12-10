'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const LINKS = [
  ['/tech/pc/', '🛠️ Fix-my-PC'],
  ['/tech/wifi/', '📶 Wi-Fi'],
  ['/focus/', '🌱 Focus'],
  ['/safe/', '🧭 Safe web'],
  ['/story/', '🌙 Stories'],
];

export default function Nav() {
  const path = (usePathname() || '/').replace(/\/?$/, '/');
  return (
    <nav className="topnav" aria-label="Main">
      <Link href="/" className="brand">🧰 Handy</Link>
      <div className="links">
        {LINKS.map(([href, label]) => (
          <Link key={href} href={href} aria-current={path === href ? 'page' : undefined}>{label}</Link>
        ))}
      </div>
    </nav>
  );
}
