import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '../data';
import TiltCard from './TiltCard';

const FILTERS = ['All', 'Suitelet', 'Map/Reduce', 'RESTlet', 'Integration'];

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const shown = projects.filter((p) => filter === 'All' || p.cat === filter);

  return (
    <section className="section" id="projects">
      <div className="section-head reveal">
        <p className="label">03 / Projects</p>
        <h2>Real problems, <span className="grad">solved in SuiteScript</span></h2>
        <p className="sub">Work from client NetSuite accounts. Client names are left out; I'm happy to walk through the details in an interview.</p>
      </div>

      <div className="filters reveal" role="group" aria-label="Filter projects">
        {FILTERS.map((f) => (
          <button key={f} className={filter === f ? 'on' : ''} onClick={() => setFilter(f)} aria-pressed={filter === f}>{f}</button>
        ))}
      </div>

      <div className="project-grid">
        {shown.map((p, i) => (
          <TiltCard key={p.title} as="article" className="project" max={10}>
            <div className="project-top">
              <span className="project-num">{String(i + 1).padStart(2, '0')}</span>
              <span className="project-cat">{p.cat}</span>
            </div>
            <h3>{p.title}</h3>
            <dl>
              <dt>Problem</dt><dd>{p.problem}</dd>
              <dt>Built</dt><dd>{p.built}</dd>
            </dl>
            <p className="project-result"><ArrowUpRight size={16} /> {p.result}</p>
            <ul className="project-stack">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
          </TiltCard>
        ))}
      </div>
    </section>
  );
}
