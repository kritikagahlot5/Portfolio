import { profile } from '../data';

export default function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} {profile.name} · NetSuite Developer · {profile.location}</p>
      <p className="muted">Built with React &amp; Three.js. NetSuite and SuiteScript are trademarks of Oracle.</p>
    </footer>
  );
}
