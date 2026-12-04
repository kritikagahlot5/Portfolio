import { useEffect, useMemo, useRef } from 'react';
import { skillGroups } from '../data';

// A rotating 3D sphere of skill tags. Drag or move the pointer to spin it.
function SkillSphere({ tags }) {
  const boxRef = useRef(null);
  const itemRefs = useRef([]);

  const points = useMemo(() => {
    const n = tags.length;
    return tags.map((_, i) => {
      const y = 1 - (i / (n - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const th = Math.PI * (3 - Math.sqrt(5)) * i;
      return [Math.cos(th) * r, y, Math.sin(th) * r];
    });
  }, [tags]);

  useEffect(() => {
    const box = boxRef.current;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let ax = 0.0016, ay = 0.0032;          // spin speed
    let rotX = 0, rotY = 0;
    let dragging = false, lx = 0, ly = 0;
    let raf = 0, visible = true;

    const place = () => {
      const R = box.clientWidth * 0.42;
      const cx = Math.cos(rotX), sx = Math.sin(rotX), cy = Math.cos(rotY), sy = Math.sin(rotY);
      points.forEach(([x, y, z], i) => {
        // rotate around Y then X
        const x1 = x * cy + z * sy;
        const z1 = -x * sy + z * cy;
        const y2 = y * cx - z1 * sx;
        const z2 = y * sx + z1 * cx;
        const el = itemRefs.current[i];
        if (!el) return;
        const s = (z2 + 2) / 3;
        el.style.transform = `translate(-50%, -50%) translate3d(${x1 * R}px, ${y2 * R}px, ${z2 * R}px) scale(${s})`;
        el.style.opacity = String(0.25 + ((z2 + 1) / 2) * 0.75);
        el.style.zIndex = String(Math.round((z2 + 1) * 100));
      });
    };

    const tick = () => {
      if (!dragging) { rotX += ax; rotY += ay; }
      place();
      if (visible && !reduce) raf = requestAnimationFrame(tick);
    };

    const onMove = (e) => {
      const r = box.getBoundingClientRect();
      if (dragging) {
        rotY += (e.clientX - lx) * 0.008;
        rotX -= (e.clientY - ly) * 0.008;
        lx = e.clientX; ly = e.clientY;
        place();
        return;
      }
      ay = ((e.clientX - r.left) / r.width - 0.5) * 0.012;
      ax = -((e.clientY - r.top) / r.height - 0.5) * 0.012;
    };
    const onDown = (e) => { dragging = true; lx = e.clientX; ly = e.clientY; box.setPointerCapture(e.pointerId); };
    const onUp = () => { dragging = false; };

    box.addEventListener('pointermove', onMove);
    box.addEventListener('pointerdown', onDown);
    box.addEventListener('pointerup', onUp);
    box.addEventListener('pointercancel', onUp);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) tick();
    });
    io.observe(box);
    place();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      box.removeEventListener('pointermove', onMove);
      box.removeEventListener('pointerdown', onDown);
      box.removeEventListener('pointerup', onUp);
      box.removeEventListener('pointercancel', onUp);
    };
  }, [points]);

  return (
    <div className="sphere" ref={boxRef} aria-hidden="true">
      <div className="sphere-core" />
      {tags.map((t, i) => (
        <span key={t.name} ref={(el) => (itemRefs.current[i] = el)} className="sphere-tag" style={{ '--c': t.color }}>{t.name}</span>
      ))}
    </div>
  );
}

export default function Skills() {
  const tags = useMemo(() => skillGroups.flatMap((g) => g.items.map((name) => ({ name, color: g.color }))), []);

  return (
    <section className="section" id="skills">
      <div className="section-head reveal">
        <p className="label">02 / Skills</p>
        <h2>The <span className="grad">SuiteCloud</span> toolkit I work with</h2>
        <p className="sub">Drag the sphere to spin it. Everything on it is something I use on client accounts.</p>
      </div>

      <div className="skills-layout">
        <SkillSphere tags={tags} />
        <div className="skill-groups">
          {skillGroups.map((g, i) => (
            <div key={g.name} className="skill-group reveal" style={{ '--c': g.color, '--d': `${i * 0.1}s` }}>
              <h3><span className="dot" />{g.name}</h3>
              <ul>{g.items.map((s) => <li key={s}>{s}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
