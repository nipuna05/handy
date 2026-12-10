import './globals.css';
import Link from 'next/link';

export const metadata = {
  title: 'Handy – everyday tools for the family',
  description: 'Fix-my-PC, Wi-Fi doctor, bedtime stories, safe-internet explorer and a focus garden.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <nav><Link href="/">🧰 Handy</Link></nav>
        <main>{children}</main>
        <footer>Runs in your browser. No accounts, no tracking. · <Link href="/about">About, privacy and your data</Link></footer>
      </body>
    </html>
  );
}
