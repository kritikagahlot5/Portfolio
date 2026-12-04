import { stats } from '../data';
import TiltCard from './TiltCard';

const steps = [
  ['Understand', 'Walk through the process with the people who use it and map every record involved.'],
  ['Design', 'Choose the right script type and plan for governance, volume and failure cases.'],
  ['Build & test', 'Develop in sandbox and test edge cases with real data before anyone sees it.'],
  ['Ship & document', 'Deploy to production with notes the next admin can actually follow.'],
];

export default function About() {
  return (
    <section className="section" id="about">
      <div className="section-head reveal">
        <p className="label">01 / About</p>
        <h2>Developer first. <span className="grad">Business process</span> always.</h2>
      </div>

      <div className="about-grid">
        <div className="about-text reveal">
          <p>
            I'm a NetSuite Technical Consultant at AGSuite Technologies in Udaipur, writing
            SuiteScript 2.x for clients across distribution, manufacturing and services.
          </p>
          <p>
            My day-to-day is Suitelet reports, Map/Reduce jobs, RESTlet integrations and the
            validations that keep NetSuite data clean. I hold an MCA (gold medal, batch rank 1),
            so I bring strong fundamentals in data and logic to every script.
          </p>
          <ol className="steps">
            {steps.map(([t, d], i) => (
              <li key={t}><span className="step-n">0{i + 1}</span><div><b>{t}</b><p>{d}</p></div></li>
            ))}
          </ol>
        </div>

        <div className="stat-grid">
          {stats.map((s, i) => (
            <TiltCard key={s.label} className="stat reveal" style={{ '--d': `${i * 0.08}s` }}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
