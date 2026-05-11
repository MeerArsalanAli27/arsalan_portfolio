import { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';

// ─── DATA ───────────────────────────────────────────────────────────────────
const SKILL_GROUPS = [
  { title: 'Languages', items: ['JavaScript', 'TypeScript', 'Python'] },
  { title: 'Frontend', items: ['React', 'Next.js', 'Tailwind CSS', 'Three.js'] },
  { title: 'Backend', items: ['Node.js', 'Express.js', 'Django', 'FastAPI'] },
  { title: 'AI & ML', items: ['TensorFlow', 'PyTorch', 'LangChain', 'OpenAI'] },
  { title: 'Cloud & DevOps', items: ['AWS', 'Docker', 'Kubernetes', 'Linux'] },
  { title: 'Databases', items: ['MongoDB', 'PostgreSQL', 'SQL'] },
  { title: 'Tools & Platforms', items: ['Git', 'Postman', 'System Design'] },
  { title: 'Stack Focus', items: ['MERN Stack', 'Full Stack Development'] },
];

const TELEM = [
  { label: 'Status', value: 'LIVE', color: 'pink', live: true },
  { label: 'Programming Languages', value: '6', color: 'blue' },
  { label: 'Technologies', value: '5+', color: 'pink' },
  { label: 'Stack', value: 'FULL', color: 'blue' },
  ,
];

const PINK = 0xff4b8c;
const BLUE = 0x33bbff;

// ─── THREE.JS HELPERS ────────────────────────────────────────────────────────
function wireMat(color, opacity) {
  return new THREE.MeshBasicMaterial({ color, wireframe: true, transparent: true, opacity });
}
function solidMat(color, opacity) {
  return new THREE.MeshBasicMaterial({ color, transparent: true, opacity });
}

function buildF1Car(scene, px, py, pz, scale, color, op) {
  const group = new THREE.Group();
  group.position.set(px, py, pz);
  group.scale.setScalar(scale);

  // Chassis body
  group.add(Object.assign(new THREE.Mesh(new THREE.BoxGeometry(7, 0.65, 2), wireMat(color, op))));

  // Nose cone
  const nose = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.5, 2.8, 8), wireMat(color, op * 0.9));
  nose.rotation.z = Math.PI / 2;
  nose.position.set(4.4, 0.04, 0);
  group.add(nose);

  // Rear wing vertical
  const rw = new THREE.Mesh(new THREE.BoxGeometry(0.15, 1.3, 2.5), wireMat(color, op * 0.85));
  rw.position.set(-3.6, 0.62, 0);
  group.add(rw);

  // Rear wing horizontal
  const rwh = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.1, 2.6), solidMat(color, 0.3));
  rwh.position.set(-3.2, 1.12, 0);
  group.add(rwh);

  // Front wing
  const fw = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.15, 3.2), wireMat(color, op * 0.8));
  fw.position.set(4.6, -0.2, 0);
  group.add(fw);

  const fwa = new THREE.Mesh(new THREE.BoxGeometry(1, 0.08, 2.8), solidMat(color, 0.25));
  fwa.position.set(4, -0.28, 0);
  group.add(fwa);

  // Sidepods
  [-1, 1].forEach(s => {
    const pod = new THREE.Mesh(new THREE.BoxGeometry(3.5, 0.5, 0.75), wireMat(color, op * 0.7));
    pod.position.set(0.3, -0.05, s * 0.98);
    group.add(pod);
  });

  // Cockpit
  const ck = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.6, 1.1, 8), wireMat(color, op * 0.75));
  ck.rotation.z = Math.PI / 2;
  ck.position.set(0.3, 0.42, 0);
  group.add(ck);

  // Halo
  const halo = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.055, 8, 24, Math.PI * 1.1), wireMat(color, op * 0.6));
  halo.position.set(0.2, 0.72, 0);
  halo.rotation.z = 0.08;
  group.add(halo);

  // Wheels + rims
  [[2.4, -0.42, 1.05], [-1.7, -0.42, 1.05], [2.4, -0.42, -1.05], [-1.7, -0.42, -1.05]].forEach(([wx, wy, wz]) => {
    const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.38, 12), wireMat(color, op * 0.65));
    wh.rotation.x = Math.PI / 2;
    wh.position.set(wx, wy, wz);
    group.add(wh);

    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.04, 6, 18), solidMat(color, 0.35));
    rim.position.set(wx, wy, wz);
    rim.rotation.x = Math.PI / 2;
    group.add(rim);
  });

  // Exhaust glow
  const ex = new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 8), solidMat(color, 0.6));
  ex.position.set(-3.7, 0, 0);
  group.add(ex);

  scene.add(group);
  return group;
}

function buildRing(scene, x, y, z, r, color, opacity, wireframe = false) {
  const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity, wireframe });
  const mesh = new THREE.Mesh(new THREE.TorusGeometry(r, r * 0.06, 12, 64), mat);
  mesh.position.set(x, y, z);
  scene.add(mesh);
  return mesh;
}

function buildShard(scene, x, y, z, s, color, opacity) {
  const mat = new THREE.MeshBasicMaterial({ color, wireframe: true, transparent: true, opacity });
  const mesh = new THREE.Mesh(new THREE.OctahedronGeometry(s), mat);
  mesh.position.set(x, y, z);
  scene.add(mesh);
  return mesh;
}

// ─── SKILL CARD ──────────────────────────────────────────────────────────────
function SkillCard({ group, index }) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0, z: 0, scale: 1 });
  const isPink = index % 2 === 0;
  const fill = useRef(Math.round(42 + Math.random() * 52)).current;

  const handleMouseMove = useCallback(e => {
    const r = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    setTilt({ x: -y * 18, y: x * 18, z: 20, scale: 1.03 });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setTilt({ x: 0, y: 0, z: 0, scale: 1 });
  }, []);

  const stripeGrad = isPink
    ? 'linear-gradient(90deg, #ff4b8c, #ff9bcc 60%, transparent)'
    : 'linear-gradient(90deg, #0055ff, #33bbff 60%, transparent)';
  const glowGrad = isPink
    ? 'linear-gradient(180deg, rgba(255,75,140,0.15), transparent)'
    : 'linear-gradient(180deg, rgba(51,187,255,0.12), transparent)';
  const cutGrad = isPink
    ? 'linear-gradient(135deg, transparent 50%, rgba(255,75,140,0.4) 50%)'
    : 'linear-gradient(135deg, transparent 50%, rgba(51,187,255,0.4) 50%)';
  const tachGrad = isPink
    ? 'linear-gradient(90deg, #aa0055, #ff4b8c, #ffb0d8)'
    : 'linear-gradient(90deg, #0033aa, #33bbff, #a8e8ff)';
  const idxColor = isPink ? 'rgba(255,75,140,0.28)' : 'rgba(51,187,255,0.28)';
  const glowShadow = isPink ? '#ff4b8c' : '#33bbff';

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        position: 'relative',
        borderRadius: 8,
        overflow: 'hidden',
        background: 'var(--color-carbon, rgba(10,4,32,0.78))',
        border: `1px solid ${isPink ? 'rgba(255,75,140,0.22)' : 'rgba(51,187,255,0.2)'}`,
        cursor: 'pointer',
        backdropFilter: 'blur(18px)',
        transform: `perspective(800px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) translateZ(${tilt.z}px) scale(${tilt.scale})`,
        transition: tilt.z > 0 ? 'transform 0.12s ease' : 'transform 0.7s cubic-bezier(0.22,1,0.36,1)',
        willChange: 'transform',
      }}
    >
      {/* Top stripe */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2.5, background: stripeGrad, boxShadow: `0 0 12px ${glowShadow}` }} />
      {/* Glow overlay */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 60, background: glowGrad, pointerEvents: 'none', opacity: 0.5 }} />
      {/* Corner cut */}
      <div style={{ position: 'absolute', bottom: 0, right: 0, width: 26, height: 26, background: cutGrad }} />

      <div style={{ padding: '20px 20px 18px', position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
          <div style={{
            fontSize: 11, fontWeight: 700, letterSpacing: '0.22em', textTransform: 'uppercase',
            color: 'var(--color-text, #f0eaff)', lineHeight: 1.4,
          }}>
            {group.title}
          </div>
          <div style={{
            fontFamily: "'Share Tech Mono', monospace", fontSize: 26, fontWeight: 700,
            lineHeight: 1, flexShrink: 0, color: isPink ? '#ff4b8c' : '#33bbff',
            textShadow: `0 0 14px ${glowShadow}`,
          }}>
            {String(index + 1).padStart(2, '0')}
          </div>
        </div>

        {/* Tachometer bar */}
        <div style={{ height: 3, borderRadius: 2, overflow: 'hidden', background: 'rgba(255,255,255,0.07)', marginBottom: 16 }}>
          <div style={{
            height: '100%', width: `${fill}%`, borderRadius: 2,
            background: tachGrad, boxShadow: `0 0 8px ${glowShadow}`,
            transition: 'width 1s cubic-bezier(0.22,1,0.36,1)',
          }} />
        </div>

        {/* Pills */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {group.items.map(item => (
            <span key={item} style={{
              fontSize: 11, fontFamily: "'Share Tech Mono', monospace",
              padding: '5px 11px', borderRadius: 3, letterSpacing: '0.04em',
              color: 'var(--color-text, #fff)',
              background: isPink ? 'rgba(255,75,140,0.12)' : 'rgba(51,187,255,0.1)',
              border: `1px solid ${isPink ? 'rgba(255,75,140,0.28)' : 'rgba(51,187,255,0.25)'}`,
            }}>
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── MAIN COMPONENT ──────────────────────────────────────────────────────────
export default function Skills() {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const camTargetRef = useRef({ x: 0, y: 0 });
  const parallaxRef = useRef({ x: 0, y: 0 });
  const curParallaxRef = useRef({ x: 0, y: 0 });

  const headerRef = useRef(null);
  const telemRef = useRef(null);
  const gridRef = useRef(null);

  // Mouse tracking
  useEffect(() => {
    const handleMouse = e => {
      mouseRef.current = {
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      };
    };
    window.addEventListener('mousemove', handleMouse);
    return () => window.removeEventListener('mousemove', handleMouse);
  }, []);

  // Parallax animation loop (CSS)
  useEffect(() => {
    let raf;
    const tick = () => {
      const mx = mouseRef.current;
      curParallaxRef.current.x += (mx.x - curParallaxRef.current.x) * 0.055;
      curParallaxRef.current.y += (mx.y - curParallaxRef.current.y) * 0.055;
      const { x, y } = curParallaxRef.current;

      if (headerRef.current) headerRef.current.style.transform = `translate(${x * 22}px, ${y * 14}px)`;
      if (telemRef.current) telemRef.current.style.transform = `translate(${x * 14}px, ${y * 9}px)`;
      if (gridRef.current) gridRef.current.style.transform = `translate(${x * 8}px,  ${y * 5}px)`;

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  // Three.js scene
  useEffect(() => {
    const canvas = canvasRef.current;
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));

    const scene = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(58, 1, 0.1, 400);
    cam.position.set(0, 4, 32);

    // F1 Cars
    const car1 = buildF1Car(scene, -18, 2, -22, 1.2, PINK, 0.75);
    const car2 = buildF1Car(scene, 12, -4, -30, 1.5, BLUE, 0.70);
    const car3 = buildF1Car(scene, 6, 10, -15, 0.8, PINK, 0.65);
    const car4 = buildF1Car(scene, -8, -8, -38, 1.8, BLUE, 0.55);

    // Championship rings
    const rings = [
      buildRing(scene, -24, 8, -20, 7, PINK, 0.45, true),
      buildRing(scene, 22, -6, -26, 8, BLUE, 0.38, true),
      buildRing(scene, 4, 14, -38, 11, PINK, 0.22),
      buildRing(scene, -8, -10, -18, 5, BLUE, 0.35),
      buildRing(scene, 30, 2, -14, 4, PINK, 0.30, true),
    ];

    // Diamond shards
    const shards = [
      buildShard(scene, -30, 12, -10, 2.5, PINK, 0.50),
      buildShard(scene, 28, -8, -12, 2.0, BLUE, 0.45),
      buildShard(scene, -12, 18, -8, 1.5, PINK, 0.40),
      buildShard(scene, 20, 15, -20, 3.0, BLUE, 0.35),
      buildShard(scene, 0, -14, -10, 1.8, PINK, 0.38),
      buildShard(scene, -22, -12, -18, 2.2, BLUE, 0.42),
    ];

    // Particles (bicolor)
    const N = 600;
    const pGeo = new THREE.BufferGeometry();
    const pos = new Float32Array(N * 3);
    const col = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 120;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 80;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 100;
      const pink = Math.random() > 0.5;
      col[i * 3] = pink ? 1 : 0.2;
      col[i * 3 + 1] = pink ? 0.29 : 0.73;
      col[i * 3 + 2] = pink ? 0.55 : 1;
    }
    pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const particles = new THREE.Points(pGeo, new THREE.PointsMaterial({ size: 0.26, vertexColors: true, transparent: true, opacity: 0.95 }));
    scene.add(particles);

    // Speed streak lines
    for (let i = 0; i < 28; i++) {
      const y = (Math.random() - 0.5) * 50;
      const z = -8 - Math.random() * 50;
      const gx = (Math.random() - 0.5) * 20;
      const len = 15 + Math.random() * 40;
      const c = Math.random() > 0.5 ? PINK : BLUE;
      const geo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(gx - len, y, z),
        new THREE.Vector3(gx + len, y, z),
      ]);
      scene.add(new THREE.Line(geo, new THREE.LineBasicMaterial({ color: c, transparent: true, opacity: 0.2 + Math.random() * 0.3 })));
    }

    // Track curves
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-40, -12, -40), new THREE.Vector3(-20, 0, -30),
      new THREE.Vector3(0, -5, -20), new THREE.Vector3(20, 2, -30),
      new THREE.Vector3(40, -8, -40),
    ]);
    const trackPts = curve.getPoints(80);
    scene.add(new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(trackPts),
      new THREE.LineBasicMaterial({ color: PINK, transparent: true, opacity: 0.3 })
    ));
    scene.add(new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(trackPts.map(p => new THREE.Vector3(p.x, p.y + 0.4, p.z))),
      new THREE.LineBasicMaterial({ color: BLUE, transparent: true, opacity: 0.25 })
    ));

    // Dual grids
    const grid1 = new THREE.GridHelper(160, 60, PINK, 0x1a0010);
    grid1.position.y = -16;
    scene.add(grid1);

    const grid2 = new THREE.GridHelper(120, 40, BLUE, 0x00102a);
    grid2.position.y = -16;
    grid2.rotation.y = 0.5;
    scene.add(grid2);

    // Resize handler
    const onResize = () => {
      const w = canvas.offsetWidth || window.innerWidth;
      const h = canvas.offsetHeight || window.innerHeight;
      renderer.setSize(w, h, false);
      cam.aspect = w / h;
      cam.updateProjectionMatrix();
    };
    onResize();
    window.addEventListener('resize', onResize);

    // Animation loop
    let t = 0;
    let raf;
    const camX = { v: 0 }, camY = { v: 0 };

    const animate = () => {
      raf = requestAnimationFrame(animate);
      t += 0.007;

      // Smooth camera parallax
      const mx = mouseRef.current;
      camX.v += (mx.x * 8 - camX.v) * 0.028;
      camY.v += (-mx.y * 4 - camY.v) * 0.028;
      cam.position.x = camX.v;
      cam.position.y = 4 + camY.v;
      cam.lookAt(0, -2, 0);

      // Cars hover + rotate
      car1.rotation.y = Math.sin(t * 0.38) * 0.22;
      car1.position.y = 2 + Math.sin(t * 0.65) * 0.8;
      car1.rotation.x = Math.sin(t * 0.3) * 0.04;

      car2.rotation.y = Math.sin(t * 0.32 + 1.2) * 0.18;
      car2.position.y = -4 + Math.cos(t * 0.55) * 0.7;
      car2.rotation.x = Math.cos(t * 0.28) * 0.03;

      car3.rotation.y = Math.sin(t * 0.45 + 2.4) * 0.25;
      car3.position.y = 10 + Math.sin(t * 0.72 + 1) * 0.6;

      car4.rotation.y = Math.sin(t * 0.28 + 3) * 0.15;
      car4.position.y = -8 + Math.cos(t * 0.5 + 2) * 0.9;

      // Rings multi-axis spin
      rings[0].rotation.x = t * 0.22; rings[0].rotation.z = t * 0.12;
      rings[1].rotation.y = t * 0.18; rings[1].rotation.x = -t * 0.14;
      rings[2].rotation.z = t * 0.10; rings[2].rotation.y = t * 0.08;
      rings[3].rotation.x = -t * 0.25; rings[3].rotation.z = t * 0.16;
      rings[4].rotation.y = -t * 0.20; rings[4].rotation.x = t * 0.18;

      // Shards spin + bob
      shards.forEach((s, i) => {
        s.rotation.x = t * (i % 2 ? 0.35 : -0.3);
        s.rotation.y = t * 0.4 + i;
        s.rotation.z = t * 0.2 - i * 0.3;
        s.position.y += Math.sin(t + i * 1.3) * 0.015;
      });

      // Grids counter-rotate
      grid1.rotation.y = t * 0.04;
      grid2.rotation.y = 0.5 - t * 0.035;

      // Particles breathe
      const pa = pGeo.attributes.position.array;
      for (let i = 1; i < N * 3; i += 3) pa[i] += Math.sin(t + i) * 0.004;
      pGeo.attributes.position.needsUpdate = true;

      renderer.render(scene, cam);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
    };
  }, []);

  return (
    <section
      id="skills"
      style={{
        position: 'relative',
        background: 'var(--color-background, #02000d)',
        minHeight: '100vh',
        fontFamily: "'Exo 2', sans-serif",
        overflow: 'hidden',
        color: 'var(--color-text, #fff)',
      }}
    >
      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Exo+2:ital,wght@0,200;0,400;0,700;0,900;1,900&family=Share+Tech+Mono&display=swap');
        @keyframes pulse {
          0%,100% { transform: scale(1); opacity: 1; }
          50%      { transform: scale(0.6); opacity: 0.3; }
        }
      `}</style>

      {/* Three.js canvas */}
      <canvas ref={canvasRef} style={{ position: 'absolute', inset: 0, zIndex: 0, width: '100%', height: '100%' }} />

      {/* Atmosphere */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none', background: 'radial-gradient(ellipse 80% 60% at 20% 30%, rgba(255,75,140,0.13) 0%, transparent 60%)' }} />
      <div style={{ position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none', background: 'radial-gradient(ellipse 70% 50% at 80% 70%, rgba(51,187,255,0.11) 0%, transparent 60%)' }} />
      <div style={{ position: 'absolute', inset: 0, zIndex: 2, pointerEvents: 'none', background: 'radial-gradient(ellipse at 50% 50%, transparent 25%, rgba(2,0,13,0.88) 100%)' }} />

      {/* Team badge */}
      <div style={{
        position: 'absolute', top: 28, right: 28, zIndex: 30,
        fontFamily: "'Share Tech Mono', monospace", fontSize: 9.5, letterSpacing: '0.32em',
        color: 'var(--color-text, #ff82c8)', display: 'flex', alignItems: 'center', gap: 10,
        textTransform: 'uppercase',
      }}>
        BWT Alpine F1 Team · A524
        <div style={{ width: 1, height: 36, background: 'linear-gradient(180deg, #ff4b8c, #33bbff, transparent)' }} />
      </div>

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 10, padding: 'clamp(24px, 4vw, 44px) clamp(16px, 4vw, 32px) 80px', maxWidth: 1300, margin: '0 auto' }}>

        {/* Header – parallax layer 1 */}
        <div ref={headerRef} style={{ marginBottom: 34, willChange: 'transform' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
            <div style={{ width: 36, height: 2, background: 'linear-gradient(90deg,#ff4b8c,#33bbff)', boxShadow: '0 0 10px #ff4b8c' }} />
            <span style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: 10.5, letterSpacing: '0.4em', color: 'var(--color-text, #ff82c8)', textTransform: 'uppercase' }}>
              Technical Profile
            </span>
          </div>

          <h2 style={{ fontSize: 'clamp(3rem,6vw,5.5rem)', fontWeight: 900, fontStyle: 'italic', textTransform: 'uppercase', lineHeight: 0.88, letterSpacing: '-0.01em' }}>
            <span style={{ display: 'block', color: 'var(--color-text, #fff)' }}>
              My Skills built
            </span>
            <span style={{ display: 'block', color: '#ff4b8c', textShadow: '0 0 30px rgba(255,75,140,0.5)' }}>
              for modern
            </span>
            <span style={{ display: 'block', color: '#4dd4ff', textShadow: '0 0 30px rgba(51,187,255,0.5)' }}>
              full stack dev
            </span>
          </h2>
          <p style={{ marginTop: 18, fontSize: 13.5, color: 'var(--color-text, #c8d8ff)', fontFamily: "'Share Tech Mono', monospace", letterSpacing: '0.07em', lineHeight: 1.8, maxWidth: 520, textShadow: '0 0 20px rgba(51,187,255,0.2)' }}>
            // Full-stack engineering disciplines — production grade — race ready
          </p>
        </div>

        {/* Telemetry bar – parallax layer 2 */}
        <div
          ref={telemRef}
          style={{
            display: 'flex', flexWrap: 'wrap', marginBottom: 36,
            border: '1px solid rgba(255,75,140,0.3)', borderRadius: 4, overflow: 'hidden',
            background: 'var(--color-carbon, rgba(8,2,30,0.85))', backdropFilter: 'blur(20px)',
            boxShadow: '0 0 40px rgba(255,75,140,0.08)', willChange: 'transform',
          }}
        >
          {TELEM.map(({ label, value, color, live }) => (
            <div key={label} style={{ flex: 1, padding: '12px 16px', borderRight: '1px solid rgba(255,255,255,0.06)', display: 'flex', flexDirection: 'column', gap: 4 }}>
              <span style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: 8.5, letterSpacing: '0.32em', color: 'var(--color-text, #8899cc)', textTransform: 'uppercase' }}>{label}</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                {live && (
                  <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#ff4b8c', boxShadow: '0 0 12px #ff4b8c, 0 0 24px #ff4b8c', animation: 'pulse 1.4s infinite' }} />
                )}
                <span style={{
                  fontFamily: "'Share Tech Mono', monospace", fontSize: 14, fontWeight: 700,
                  color: color === 'pink' ? '#ff6ec7' : color === 'blue' ? '#4dd4ff' : 'var(--color-text, #fff)',
                  textShadow: color === 'pink' ? '0 0 12px rgba(255,75,140,0.7)' : color === 'blue' ? '0 0 12px rgba(51,187,255,0.7)' : 'none',
                }}>
                  {value}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Skills grid – parallax layer 3 */}
        <div
          ref={gridRef}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(200px, 100%), 1fr))', gap: 16, willChange: 'transform' }}
        >
          {SKILL_GROUPS.map((group, i) => (
            <SkillCard key={group.title} group={group} index={i} />
          ))}
        </div>

        {/* Bottom stripe */}
        <div style={{ marginTop: 48, display: 'flex', gap: 4 }}>
          <div style={{ flex: 2, height: 3, borderRadius: 2, background: '#ff4b8c', boxShadow: '0 0 10px #ff4b8c, 0 0 20px rgba(255,75,140,0.5)' }} />
          <div style={{ flex: 1, height: 3, borderRadius: 2, background: '#33bbff', boxShadow: '0 0 10px #33bbff' }} />
          <div style={{ flex: 6, height: 3, borderRadius: 2, background: 'rgba(255,255,255,0.05)' }} />
        </div>
      </div>
    </section>
  );
}