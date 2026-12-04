import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { codeSamples } from '../data';
import { highlight } from '../highlight';

// Four code samples on the faces of a 3D cube that turns between them.
export default function CodeCube() {
  const [idx, setIdx] = useState(0);
  const [half, setHalf] = useState(400);
  const stageRef = useRef(null);
  const n = codeSamples.length;

  useEffect(() => {
    const el = stageRef.current;
    const ro = new ResizeObserver(([e]) => setHalf(e.contentRect.width / 2));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const go = (d) => setIdx((i) => i + d);
  const active = ((idx % n) + n) % n;
  // Turn the cube the short way round to reach face i
  const jump = (i) => {
    let diff = (i - active + n) % n;
    if (diff > n / 2) diff -= n;
    setIdx(idx + diff);
  };

  return (
    <section className="section" id="code">
      <div className="section-head reveal">
        <p className="label">04 / Code</p>
        <h2>How I write <span className="grad">SuiteScript</span></h2>
        <p className="sub">Original examples of the script types I use most. Written for this portfolio, not copied from client accounts.</p>
      </div>

      <div className="cube-tabs reveal" role="tablist" aria-label="Code samples">
        {codeSamples.map((s, i) => (
          <button key={s.id} role="tab" aria-selected={active === i} className={active === i ? 'on' : ''}
            onClick={() => jump(i)}>
            {s.label}
          </button>
        ))}
      </div>

      <p className="cube-intro">{codeSamples[active].intro}</p>

      <div className="cube-stage" ref={stageRef}>
        <div className="cube" style={{ transform: `translateZ(${-half}px) rotateY(${-idx * 90}deg)` }}>
          {codeSamples.map((s, i) => (
            <div key={s.id} className={`cube-face ${active === i ? 'front' : ''}`} style={{ transform: `rotateY(${i * 90}deg) translateZ(${half}px)` }} aria-hidden={active !== i}>
              <div className="win-bar"><i /><i /><i /><span>{s.file}</span><em>{s.label}</em></div>
              <pre><code>{highlight(s.code)}</code></pre>
            </div>
          ))}
        </div>
      </div>

      <div className="cube-nav">
        <button onClick={() => go(-1)} aria-label="Previous sample"><ChevronLeft size={20} /></button>
        <span>{String(active + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}</span>
        <button onClick={() => go(1)} aria-label="Next sample"><ChevronRight size={20} /></button>
      </div>
    </section>
  );
}
