import { useEffect, useRef } from 'react';
import * as THREE from 'three';

// Full-screen WebGL background: a wireframe "ERP core" with orbiting record nodes,
// data links streaming to the core, and a starfield. Reacts to mouse and scroll.
export default function Scene3D() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      return; // No WebGL: the CSS gradient background still shows
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x05070d, 0.045);
    const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 0, 9);

    const CYAN = 0x22d3ee, LIME = 0xa3e635, AMBER = 0xf59e0b;

    // Lights
    scene.add(new THREE.AmbientLight(0xffffff, 0.35));
    const l1 = new THREE.PointLight(CYAN, 30, 30); l1.position.set(4, 3, 5); scene.add(l1);
    const l2 = new THREE.PointLight(AMBER, 18, 30); l2.position.set(-5, -3, 3); scene.add(l2);

    const rig = new THREE.Group(); // moved by scroll/mouse
    scene.add(rig);

    // Core: solid faceted inner + glowing wireframe shell
    const core = new THREE.Group();
    rig.add(core);
    const inner = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.15, 1),
      new THREE.MeshStandardMaterial({ color: 0x0b1324, emissive: 0x0e7490, emissiveIntensity: 0.35, metalness: 0.6, roughness: 0.25, flatShading: true })
    );
    core.add(inner);
    const shell = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.6, 1)),
      new THREE.LineBasicMaterial({ color: CYAN, transparent: true, opacity: 0.55 })
    );
    core.add(shell);
    const outer = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.DodecahedronGeometry(2.15, 0)),
      new THREE.LineBasicMaterial({ color: LIME, transparent: true, opacity: 0.18 })
    );
    core.add(outer);

    // Orbit rings
    const rings = [];
    [[2.9, 0.3, CYAN], [3.5, -0.5, LIME], [4.2, 1.1, AMBER]].forEach(([r, tilt, color], i) => {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(r, 0.008, 8, 160),
        new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.35 })
      );
      ring.rotation.x = Math.PI / 2 + tilt;
      ring.rotation.y = i * 0.6;
      rig.add(ring);
      rings.push({ ring, r, tilt, speed: 0.12 + i * 0.05, color });
    });

    // Nodes (records) orbiting on the rings, with links to the core
    const nodes = [];
    const nodeGeo = new THREE.SphereGeometry(0.09, 16, 16);
    rings.forEach((rg, ri) => {
      const count = 3 + ri;
      for (let k = 0; k < count; k++) {
        const mat = new THREE.MeshBasicMaterial({ color: rg.color });
        const m = new THREE.Mesh(nodeGeo, mat);
        const halo = new THREE.Mesh(new THREE.SphereGeometry(0.2, 16, 16), new THREE.MeshBasicMaterial({ color: rg.color, transparent: true, opacity: 0.15 }));
        m.add(halo);
        rig.add(m);
        nodes.push({ m, ring: rg, phase: (k / count) * Math.PI * 2 + ri });
      }
    });
    const linkPositions = new Float32Array(nodes.length * 6);
    const linkGeo = new THREE.BufferGeometry();
    linkGeo.setAttribute('position', new THREE.BufferAttribute(linkPositions, 3));
    const links = new THREE.LineSegments(linkGeo, new THREE.LineBasicMaterial({ color: CYAN, transparent: true, opacity: 0.12 }));
    rig.add(links);

    // Data packets travelling along links toward the core
    const packets = nodes.map((n, i) => {
      const p = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 8), new THREE.MeshBasicMaterial({ color: 0xffffff }));
      rig.add(p);
      return { p, node: n, t: (i * 0.37) % 1 };
    });

    // Starfield
    const starCount = window.innerWidth < 700 ? 900 : 1800;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const r = 12 + Math.random() * 30;
      const th = Math.random() * Math.PI * 2;
      const ph = Math.acos(2 * Math.random() - 1);
      starPos.set([r * Math.sin(ph) * Math.cos(th), r * Math.sin(ph) * Math.sin(th), r * Math.cos(ph)], i * 3);
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0x9fb3d1, size: 0.05, transparent: true, opacity: 0.8, sizeAttenuation: true }));
    scene.add(stars);

    // Interaction state
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    let scrollP = 0;
    const onMove = (e) => {
      mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.ty = (e.clientY / window.innerHeight) * 2 - 1;
    };
    const onScroll = () => {
      scrollP = Math.min(window.scrollY / window.innerHeight, 3);
    };
    const layout = () => {
      const w = window.innerWidth, h = window.innerHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', layout);
    onScroll();

    const v = new THREE.Vector3();
    const clock = new THREE.Clock();
    let raf = 0;
    let running = true;

    const frame = () => {
      const t = clock.getElapsedTime();
      const wide = window.innerWidth > 1000;

      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;

      // Hero: core sits right of the text; on scroll it drifts back and recedes
      const baseX = wide ? 2.6 : 0;
      const baseY = wide ? 0 : 0.9;
      rig.position.x = baseX - Math.min(scrollP, 1) * (wide ? 1.2 : 0);
      rig.position.y = baseY + scrollP * 0.6;
      rig.position.z = -scrollP * 2.2;
      rig.rotation.y = mouse.x * 0.45 + scrollP * 0.9;
      rig.rotation.x = mouse.y * 0.3 + scrollP * 0.25;

      core.rotation.y = t * 0.25;
      core.rotation.x = t * 0.12;
      shell.rotation.z = -t * 0.1;
      outer.rotation.y = -t * 0.08;
      inner.material.emissiveIntensity = 0.3 + Math.sin(t * 1.6) * 0.12;

      rings.forEach((rg, i) => { rg.ring.rotation.z = t * rg.speed * (i % 2 ? -1 : 1); });

      nodes.forEach((n, i) => {
        const a = n.phase + t * n.ring.speed * (i % 2 ? 1.2 : 1);
        v.set(Math.cos(a) * n.ring.r, 0, Math.sin(a) * n.ring.r);
        v.applyEuler(n.ring.ring.rotation);
        n.m.position.copy(v);
        linkPositions.set([0, 0, 0, v.x, v.y, v.z], i * 6);
      });
      linkGeo.attributes.position.needsUpdate = true;

      packets.forEach((pk) => {
        pk.t = (pk.t + 0.006) % 1;
        pk.p.position.copy(pk.node.m.position).multiplyScalar(1 - pk.t);
      });

      stars.rotation.y = t * 0.01 + mouse.x * 0.05;
      stars.rotation.x = mouse.y * 0.03;

      camera.position.x = mouse.x * 0.4;
      camera.position.y = -mouse.y * 0.3;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
      if (running && !reduce) raf = requestAnimationFrame(frame);
    };
    frame();

    const onVisibility = () => {
      running = !document.hidden;
      if (running && !reduce) { cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); }
    };
    document.addEventListener('visibilitychange', onVisibility);
    if (reduce) window.addEventListener('scroll', frame, { passive: true });

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('scroll', frame);
      window.removeEventListener('resize', layout);
      document.removeEventListener('visibilitychange', onVisibility);
      scene.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
        if (o.material) o.material.dispose();
      });
      renderer.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className="scene3d" aria-hidden="true" />;
}
