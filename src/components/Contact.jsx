import { useState } from 'react';
import { Check, Copy, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { profile } from '../data';
import TiltCard from './TiltCard';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const cards = [
    { icon: <Mail size={22} />, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { icon: <Linkedin size={22} />, label: 'LinkedIn', value: 'kritikagahlot980', href: profile.linkedin },
    { icon: <Github size={22} />, label: 'GitHub', value: 'kritikagahlot5', href: profile.github },
    { icon: <Phone size={22} />, label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
  ];

  return (
    <section className="section contact" id="contact">
      <div className="contact-panel reveal">
        <p className="label">06 / Contact</p>
        <h2>Hiring a <span className="grad">NetSuite developer?</span></h2>
        <p className="sub">I'm open to NetSuite developer and technical consultant roles, remote or hybrid. I reply within one working day.</p>
        <div className="contact-cta">
          <a className="btn-3d" href={`mailto:${profile.email}?subject=NetSuite%20developer%20role`}><span><Mail size={18} /> Email me</span></a>
          <button className="btn-ghost" onClick={copy}>{copied ? <><Check size={16} /> Copied!</> : <><Copy size={16} /> Copy email</>}</button>
        </div>
      </div>

      <div className="contact-grid">
        {cards.map((c, i) => (
          <TiltCard key={c.label} as="a" href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="contact-card reveal" style={{ '--d': `${i * 0.08}s` }}>
            <span className="cc-icon">{c.icon}</span>
            <span className="cc-label">{c.label}</span>
            <span className="cc-value">{c.value}</span>
          </TiltCard>
        ))}
      </div>
    </section>
  );
}
