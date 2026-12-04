import { useEffect, useState } from 'react';
import { ArrowDown, Mail, Sparkles } from 'lucide-react';
import { profile } from '../data';
import { highlight } from '../highlight';

const ROLES = ['Suitelets', 'Map/Reduce jobs', 'RESTlet integrations', 'User Event logic', 'SuiteQL reports'];

const CARD_CODE = `define(['N/record'], (record) => {
  const kritika = {
    role: 'NetSuite Developer',
    stack: ['SuiteScript 2.1', 'SuiteQL'],
    ships: 'clean, governed code',
    openToWork: true
  };
  return kritika;
});`;

export default function Hero() {
  const [i, setI] = useState(0);
  const [txt, setTxt] = useState('');

  // Typewriter cycling through script types
  useEffect(() => {
    const word = ROLES[i];
    if (txt.length < word.length) {
      const t = setTimeout(() => setTxt(word.slice(0, txt.length + 1)), 55);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => { setTxt(''); setI((i + 1) % ROLES.length); }, 1800);
    return () => clearTimeout(t);
  }, [txt, i]);

  return (
    <section className="hero" id="top">
      <div className="hero-copy">
        <p className="kicker"><Sparkles size={14} /> {profile.title} · {profile.company}</p>
        <h1>
          <span className="h1-line">Kritika</span>
          <span className="h1-line outline">Gahlot</span>
        </h1>
        <p className="hero-role">
          NetSuite developer building <span className="typed">{txt}</span><span className="caret">|</span>
        </p>
        <p className="hero-lead">
          I turn manual NetSuite processes into reliable SuiteScript 2.x automation:
          reports teams actually use, bulk jobs that respect governance, and
          integrations that keep data in sync.
        </p>
        <div className="hero-cta">
          <a className="btn-3d" href="#projects"><span>See my work</span></a>
          <a className="btn-ghost" href="#contact"><Mail size={16} /> Hire me</a>
        </div>
      </div>

      <div className="hero-card-wrap" aria-hidden="true">
        <div className="float-card">
          <div className="win-bar"><i /><i /><i /><span>kritika.js</span></div>
          <pre><code>{highlight(CARD_CODE)}</code></pre>
        </div>
        <div className="float-chip chip-a">SuiteScript 2.1</div>
        <div className="float-chip chip-b"><b /> Open to roles</div>
        <div className="float-chip chip-c">governance ✓</div>
      </div>

      <a className="scroll-cue" href="#about" aria-label="Scroll to About"><ArrowDown size={18} /></a>
    </section>
  );
}
