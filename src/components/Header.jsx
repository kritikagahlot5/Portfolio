import { useEffect, useState } from 'react';
import { Github, Linkedin, Mail, Menu, X } from 'lucide-react';
import { profile } from '../data';

const links = [
  ['about', 'About'],
  ['skills', 'Skills'],
  ['projects', 'Projects'],
  ['code', 'Code'],
  ['experience', 'Experience'],
  ['contact', 'Contact'],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const spy = new IntersectionObserver((entries) => {
      entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
    }, { rootMargin: '-45% 0px -50% 0px' });
    links.forEach(([id]) => { const s = document.getElementById(id); if (s) spy.observe(s); });

    return () => { window.removeEventListener('scroll', onScroll); spy.disconnect(); };
  }, []);

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <a href="#top" className="brand" aria-label="Kritika Gahlot, back to top">
        <span className="brand-cube" aria-hidden="true"><i /><i /><i /><i /><i /><i /></span>
        <span>kritika<b>.ns</b></span>
      </a>

      <nav className={`nav ${open ? 'open' : ''}`} aria-label="Main">
        {links.map(([id, label]) => (
          <a key={id} href={`#${id}`} className={active === id ? 'active' : ''} onClick={() => setOpen(false)}>{label}</a>
        ))}
      </nav>

      <div className="header-icons">
        <a href={`mailto:${profile.email}`} title="Email"><Mail size={18} /></a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer" title="LinkedIn"><Linkedin size={18} /></a>
        <a href={profile.github} target="_blank" rel="noreferrer" title="GitHub"><Github size={18} /></a>
        <button className="menu-btn" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
    </header>
  );
}
