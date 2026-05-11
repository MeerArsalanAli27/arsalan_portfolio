import { useRef, useEffect, useState, useCallback } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { motion, AnimatePresence } from 'framer-motion';
import * as THREE from 'three';
import { useLazyCanvas } from '../hooks/useLazyCanvas';

// ─── Data ──────────────────────────────────────────────────────────────────────
const testimonials = [
  {
    quote: "Meer Arsalan Ali delivered a high-performance solution that felt like a pole position start. The speed of execution was world-class.",


    accent: '#0600ef', // Red Bull Navy

  },
  {
    quote: "The technical telemetry and engineering precision in this portfolio are exactly what we look for in our lead developers. Fastest lap.",

    accent: '#00a0de', // Williams Blue

  },
  {
    quote: "A masterclass in aerodynamics and digital efficiency. The UI flow is as smooth as a fresh set of soft tires on a sunny Sunday.",

    accent: '#ffffff', // Haas White

  },
];

// ─── 3D Floating Quote Mark ────────────────────────────────────────────────────
function FloatingQuoteMark({ accent }) {
  const groupRef = useRef();
  const targetX = useRef(-1.5);
  const targetY = useRef(0.5);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.15;
    groupRef.current.rotation.x = Math.sin(Date.now() * 0.0004) * 0.15;
    groupRef.current.position.y = Math.sin(Date.now() * 0.0006) * 0.2;
    // Lerp to target position between testimonials
    groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetX.current, delta * 1.5);
  });

  // Each time accent changes, shift position
  useEffect(() => {
    const positions = [-1.5, 1.5, -0.5];
    const i = testimonials.findIndex(t => t.accent === accent);
    targetX.current = positions[i] ?? -1.5;
  }, [accent]);

  return (
    <group ref={groupRef} position={[-1.5, 0, 0]}>
      {/* Two cylinders forming the " shape */}
      {[-0.45, 0.45].map((xOff, i) => (
        <group key={i} position={[xOff, 0, 0]}>
          {/* Top ball */}
          <mesh position={[0, 0.55, 0]}>
            <sphereGeometry args={[0.22, 24, 24]} />
            <meshStandardMaterial color="#e10600" metalness={0.9} roughness={0.1} emissive="#e10600" emissiveIntensity={0.5} />
          </mesh>
          {/* Tail */}
          <mesh position={[0.06, -0.05, 0]} rotation={[0, 0, 0.3]}>
            <capsuleGeometry args={[0.1, 0.5, 8, 16]} />
            <meshStandardMaterial color="#e10600" metalness={0.9} roughness={0.1} emissive="#e10600" emissiveIntensity={0.3} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

// ─── Particle field ────────────────────────────────────────────────────────────
function Particles() {
  const ref = useRef();
  const count = 120;
  const positions = useRef(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 20;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 12;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return arr;
  });

  useFrame(() => {
    if (!ref.current) return;
    ref.current.rotation.y += 0.0003;
    ref.current.rotation.x += 0.0001;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions.current(), 3]}
        />
      </bufferGeometry>
      <pointsMaterial size={0.03} color="#ffffff" transparent opacity={0.25} sizeAttenuation />
    </points>
  );
}

// ─── Word-by-word text reveal ──────────────────────────────────────────────────
function QuoteReveal({ text, onComplete }) {
  const words = text.split(' ');
  const [visible, setVisible] = useState(0);

  useEffect(() => {
    setVisible(0);
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setVisible(i);
      if (i >= words.length) {
        clearInterval(interval);
        setTimeout(() => onComplete?.(), 400);
      }
    }, 80);
    return () => clearInterval(interval);
  }, [text]);

  return (
    <p className="font-serif italic text-center leading-tight"
      style={{ fontSize: 'clamp(1.5rem, 4vw, 3.5rem)', maxWidth: '900px' }}>
      {words.map((word, i) => (
        <span
          key={i}
          className="inline-block mr-[0.3em] transition-all duration-300"
          style={{
            opacity: i < visible ? 1 : 0.08,
            transform: i < visible ? 'translateY(0)' : 'translateY(12px)',
          }}
        >
          {word}
        </span>
      ))}
    </p>
  );
}

// ─── Main ──────────────────────────────────────────────────────────────────────
export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [quotesDone, setQuotesDone] = useState(false);
  const [direction, setDirection] = useState(1); // 1 = forward, -1 = back
  const dragStart = useRef(null);
  const current = testimonials[index];
  const [lazyRef, isCanvasVisible] = useLazyCanvas('200px');

  const go = useCallback((dir) => {
    setDirection(dir);
    setQuotesDone(false);
    setIndex(i => (i + dir + testimonials.length) % testimonials.length);
  }, []);

  // Drag / swipe
  const onPointerDown = (e) => { dragStart.current = e.clientX; };
  const onPointerUp = (e) => {
    if (dragStart.current === null) return;
    const dx = e.clientX - dragStart.current;
    if (Math.abs(dx) > 60) go(dx < 0 ? 1 : -1);
    dragStart.current = null;
  };

  // Line-split slide variants
  const lineVariants = {
    enter: (dir) => ({ y: dir > 0 ? 60 : -60, opacity: 0 }),
    center: { y: 0, opacity: 1, transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] } },
    exit: (dir) => ({
      y: dir > 0 ? -60 : 60,
      opacity: 0,
      transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1] },
    }),
  };

  return (
    <section
      id="testimonials"
      ref={lazyRef}
      className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden pointer-events-auto bg-background"
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
    >
      {/* ── Background Glow ── */}
      <div className="absolute inset-0 z-0 pointer-events-none bg-accent/5">
      </div>

      {/* ── Radial glow ── */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none transition-all duration-1000"
        style={{ background: `radial-gradient(ellipse 60% 60% at 50% 50%, ${current.accent}0a 0%, transparent 70%)` }}
      />

      {/* ── Quote content ── */}
      <div className="relative z-10 flex flex-col items-center justify-center px-8 md:px-24 text-white text-center max-w-5xl mx-auto">

        {/* Opening typographic quote mark */}
        <div
          className="font-serif italic leading-none mb-6 select-none"
          style={{ fontSize: '8rem', lineHeight: 0.6, color: current.accent, opacity: 0.25 }}
        >
          "
        </div>

        {/* Quote text (animated word by word, slides on transition) */}
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={index}
            custom={direction}
            variants={lineVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="mb-10"
          >
            <QuoteReveal
              text={current.quote}
              onComplete={() => setQuotesDone(true)}
            />
          </motion.div>
        </AnimatePresence>

        {/* Client info — fades up after quote completes */}
        <AnimatePresence>
          {quotesDone && (
            <motion.div
              key={`info-${index}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
              className="flex flex-col items-center gap-3"
            >
              {/* Avatar */}
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-sans font-semibold border"
                style={{ backgroundColor: `${current.accent}20`, borderColor: `${current.accent}60`, color: current.accent }}
              >
                {current.initials}
              </div>
              <div>
                <p className="font-sans font-medium text-sm text-white">{current.name}</p>
                <p className="font-sans text-xs text-white/40 mt-0.5">{current.role}, {current.company}</p>
              </div>

              {/* Accent line */}
              <div className="w-8 h-px mt-1" style={{ backgroundColor: current.accent }} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── Navigation arrows ── */}
      <div className="absolute z-20 flex items-center gap-6 bottom-12 left-1/2 -translate-x-1/2">
        {/* Prev */}
        <button
          onClick={() => go(-1)}
          className="group w-10 h-10 flex items-center justify-center border border-white/20 rounded-full text-white hover:border-accent transition-colors duration-300 pointer-events-auto"
        >
          <span className="block transition-transform duration-300 group-hover:-translate-x-1">←</span>
        </button>

        {/* Dots */}
        <div className="flex items-center gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => { setDirection(i > index ? 1 : -1); setQuotesDone(false); setIndex(i); }}
              className="w-1.5 h-1.5 rounded-full transition-all duration-300 pointer-events-auto"
              style={{
                backgroundColor: i === index ? current.accent : 'rgba(255,255,255,0.2)',
                transform: i === index ? 'scale(1.4)' : 'scale(1)',
              }}
            />
          ))}
        </div>

        {/* Next */}
        <button
          onClick={() => go(1)}
          className="group w-10 h-10 flex items-center justify-center border border-white/20 rounded-full text-white hover:border-accent transition-colors duration-300 pointer-events-auto"
        >
          <span className="block transition-transform duration-300 group-hover:translate-y-1">→</span>
        </button>
      </div>

      {/* ── Testimonial counter ── */}
      <div className="absolute top-10 right-12 z-20 font-sans text-xs text-white/30 tracking-widest">
        {String(index + 1).padStart(2, '0')} / {String(testimonials.length).padStart(2, '0')}
      </div>
    </section>
  );
}
