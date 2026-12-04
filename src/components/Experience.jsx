import { Briefcase, GraduationCap, MapPin } from 'lucide-react';
import { education, experience } from '../data';
import TiltCard from './TiltCard';

export default function Experience() {
  return (
    <section className="section" id="experience">
      <div className="section-head reveal">
        <p className="label">05 / Experience</p>
        <h2>Where I've <span className="grad">built things</span></h2>
      </div>

      <div className="timeline">
        {experience.map((job) => (
          <div key={job.role} className="tl-item reveal">
            <span className="tl-node" aria-hidden="true" />
            <TiltCard className="tl-card" max={5}>
              <div className="tl-head">
                <div>
                  <h3>{job.role}</h3>
                  <p className="tl-org"><Briefcase size={15} /> {job.org} <span><MapPin size={15} /> {job.place}</span></p>
                </div>
                <span className="tl-when">{job.when}</span>
              </div>
              <ul>{job.points.map((p) => <li key={p}>{p}</li>)}</ul>
            </TiltCard>
          </div>
        ))}
      </div>

      <h3 className="edu-title reveal"><GraduationCap size={22} /> Education</h3>
      <div className="edu-grid">
        {education.map((e, i) => (
          <TiltCard key={e.degree} className="edu reveal" style={{ '--d': `${i * 0.1}s` }}>
            {e.badge && <span className="edu-badge">{e.badge}</span>}
            <h4>{e.degree}</h4>
            <p className="edu-detail">{e.detail}</p>
            <p className="edu-school">{e.school}</p>
            <p className="edu-meta">{e.meta}</p>
          </TiltCard>
        ))}
      </div>
    </section>
  );
}
