// import { useRef, useEffect, useState } from 'react';
// import { Canvas, useFrame } from '@react-three/fiber';
// import gsap from 'gsap';
// import { ScrollTrigger } from 'gsap/ScrollTrigger';
// import { useLazyCanvas } from '../hooks/useLazyCanvas';

// gsap.registerPlugin(ScrollTrigger);

// // ─── Data ─────────────────────────────────────────────────────────────────────
// const steps = [
//   {
//     num: '01', name: 'Discover', sub: 'Research & Brief',
//     desc: 'Deep-dive into your goals, audience, and market to define a clear creative direction.',
//     geo: 'tetra',
//   },
//   {
//     num: '02', name: 'Define', sub: 'Strategy & Architecture',
//     desc: 'Map the information hierarchy, user flows, and technical stack before a pixel is drawn.',
//     geo: 'cube',
//   },
//   {
//     num: '03', name: 'Design', sub: 'Visual & Motion',
//     desc: 'Craft every frame: typography, color, spacing, interactions, and cinematic transitions.',
//     geo: 'torus',
//   },
//   {
//     num: '04', name: 'Develop', sub: 'Build & Integrate',
//     desc: 'Production-grade code — performant, accessible, and engineered to scale.',
//     geo: 'icosa',
//   },
//   {
//     num: '05', name: 'Deploy', sub: 'Launch & Optimize',
//     desc: 'Ship, monitor, and iterate. Every release is a starting point, not a finish line.',
//     geo: 'sphere',
//   },
// ];

// // ─── 3D Wireframe per step ─────────────────────────────────────────────────────
// function StepGeo({ type, hovered }) {
//   const ref = useRef();

//   useFrame((_, delta) => {
//     if (!ref.current) return;
//     ref.current.rotation.y += delta * (hovered ? 2 : 0.4);
//     ref.current.rotation.x += delta * (hovered ? 0.8 : 0.15);
//   });

//   return (
//     <mesh ref={ref}>
//       {type === 'tetra'  && <tetrahedronGeometry args={[1.4, 0]} />}
//       {type === 'cube'   && <boxGeometry args={[1.8, 1.8, 1.8]} />}
//       {type === 'torus'  && <torusGeometry args={[1.2, 0.4, 12, 24]} />}
//       {type === 'icosa'  && <icosahedronGeometry args={[1.4, 0]} />}
//       {type === 'sphere' && <sphereGeometry args={[1.3, 12, 12]} />}
//       <meshBasicMaterial color="#00AAFF" wireframe />
//     </mesh>
//   );
// }

// // ─── Particle trail (canvas2D overlay, only active in this section) ─────────────
// function ParticleTrail({ active }) {
//   const canvasRef = useRef(null);
//   const particles  = useRef([]);
//   const mouse      = useRef({ x: 0, y: 0 });
//   const rafRef     = useRef(null);

//   useEffect(() => {
//     if (!active) return;
//     const canvas = canvasRef.current;
//     const ctx    = canvas.getContext('2d');

//     const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
//     resize();
//     window.addEventListener('resize', resize);

//     const onMove = (e) => { mouse.current = { x: e.clientX, y: e.clientY }; };
//     window.addEventListener('mousemove', onMove);

//     const loop = () => {
//       ctx.clearRect(0, 0, canvas.width, canvas.height);

//       // spawn
//       particles.current.push({
//         x: mouse.current.x, y: mouse.current.y,
//         vx: (Math.random() - 0.5) * 1.5,
//         vy: (Math.random() - 0.5) * 1.5 - 0.5,
//         life: 1, size: Math.random() * 3 + 1,
//       });

//       // draw & age
//       particles.current = particles.current.filter(p => p.life > 0);
//       particles.current.forEach(p => {
//         p.x  += p.vx; p.y += p.vy; p.life -= 0.03;
//         ctx.beginPath();
//         ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
//         ctx.fillStyle = `rgba(0,170,255,${p.life * 0.6})`;
//         ctx.fill();
//       });

//       rafRef.current = requestAnimationFrame(loop);
//     };
//     loop();

//     return () => {
//       cancelAnimationFrame(rafRef.current);
//       window.removeEventListener('mousemove', onMove);
//       window.removeEventListener('resize', resize);
//     };
//   }, [active]);

//   if (!active) return null;
//   return (
//     <canvas
//       ref={canvasRef}
//       className="fixed inset-0 pointer-events-none z-40"
//     />
//   );
// }

// // ─── Main Section ──────────────────────────────────────────────────────────────
// export default function Process() {
//   const sectionRef   = useRef(null);
//   const trackRef     = useRef(null);
//   const lineRef      = useRef(null);
//   const [isActive,   setIsActive]   = useState(false);
//   const [hovered,    setHovered]    = useState(null);
//   const [progress,   setProgress]   = useState(0);
//   const [lazyRef, isCanvasVisible] = useLazyCanvas('400px');

//   const racingSteps = [
//     { num: '01', name: 'RECON', sub: 'Research & Brief', desc: 'Analyzing the track data and competitor telemetry to define our race direction.' },
//     { num: '02', name: 'TUNNEL', sub: 'Strategy & Architecture', desc: 'Optimizing the information flow and technical stack in the digital wind tunnel.' },
//     { num: '03', name: 'AERO', sub: 'Visual & Motion', desc: 'Crafting high-downforce visual systems: typography, motion, and cinematic curves.' },
//     { num: '04', name: 'ENGINE', sub: 'Build & Integrate', desc: 'Assembling the high-torque core — production-grade code engineered for maximum speed.' },
//     { num: '05', name: 'THE GRID', sub: 'Launch & Optimize', desc: 'Final checks before the lights go out. Continuous optimization for the podium finish.' },
//   ];

//   useEffect(() => {
//     const track   = trackRef.current;
//     const section = sectionRef.current;

//     // Pin + horizontal scroll
//     const st = ScrollTrigger.create({
//       trigger: section,
//       start: 'top top',
//       end: () => '+=' + (track.scrollWidth - window.innerWidth + 200),
//       pin: true,
//       pinSpacing: true,
//       scrub: 1,
//       onUpdate: (self) => {
//         const p = self.progress;
//         setProgress(p);
//         const maxX = -(track.scrollWidth - window.innerWidth);
//         gsap.set(track, { x: maxX * p });
//       },
//       onEnter:     () => setIsActive(true),
//       onLeave:     () => setIsActive(false),
//       onEnterBack: () => setIsActive(true),
//       onLeaveBack: () => setIsActive(false),
//     });

//     return () => st.kill();
//   }, []);

//   const totalLineW = racingSteps.length * 360 - 120;
//   const dashOffset = totalLineW * (1 - progress);

//   return (
//     <>
//       <ParticleTrail active={isActive} />

//       <section
//         id="process"
//         ref={lazyRef}
//         className="relative w-full h-screen overflow-hidden bg-background"
//       >
//         {/* Section label */}
//         <div className="absolute top-10 left-12 z-20 pointer-events-none f1-skew">
//           <span className="font-display text-[10px] tracking-[0.4em] uppercase text-aston font-bold italic">// Race Strategy</span>
//         </div>

//         {/* Horizontal track */}
//         <div
//           ref={trackRef}
//           className="absolute top-0 left-0 h-full flex items-center will-change-transform"
//           style={{ width: `${racingSteps.length * 420 + 240}px`, paddingLeft: '8rem', paddingRight: '8rem', gap: '0' }}
//         >
//           {/* SVG connecting line */}
//           <svg
//             className="absolute"
//             style={{ top: '50%', left: '8rem', transform: 'translateY(-50%)', zIndex: 1, pointerEvents: 'none' }}
//             width={totalLineW}
//             height={2}
//           >
//             <line x1={0} y1={1} x2={totalLineW} y2={1} stroke="rgba(255,255,255,0.05)" strokeWidth={1} />
//             <line
//               ref={lineRef}
//               x1={0} y1={1} x2={totalLineW} y2={1}
//               stroke="#006f62"
//               strokeWidth={2}
//               strokeDasharray={totalLineW}
//               strokeDashoffset={dashOffset}
//               style={{ transition: 'stroke-dashoffset 0.05s linear' }}
//             />
//           </svg>

//           {/* Steps */}
//           {racingSteps.map((step, i) => {
//             const stepProgress = Math.min(Math.max((progress * racingSteps.length) - i, 0), 1);

//             return (
//               <div
//                 key={step.num}
//                 className="relative flex flex-col items-start justify-center pointer-events-auto"
//                 style={{ width: '360px', minWidth: '360px', zIndex: 10, paddingRight: '60px' }}
//                 onMouseEnter={() => setHovered(i)}
//                 onMouseLeave={() => setHovered(null)}
//               >
//                 {/* Step indicator */}
//                 <div
//                   className="w-24 h-24 mb-10 relative flex items-center justify-center border-2 border-white/5 bg-carbon/50 f1-skew shadow-xl"
//                   style={{
//                     transform: `scale(${0.8 + stepProgress * 0.2}) skewX(-10deg)`,
//                     opacity: 0.3 + stepProgress * 0.7,
//                     transition: 'transform 0.4s, opacity 0.4s',
//                   }}
//                 >
//                    <span className="font-display text-4xl font-black text-white italic">{step.num}</span>

//                    {/* Progress Dot */}
//                    <div
//                     className="absolute -bottom-14 left-1/2 -translate-x-1/2 w-3 h-3 transition-all duration-500"
//                     style={{
//                       backgroundColor: stepProgress > 0.4 ? '#006f62' : 'rgba(255,255,255,0.1)',
//                       boxShadow: stepProgress > 0.4 ? '0 0 15px #006f62' : 'none',
//                       transform: 'rotate(45deg)'
//                     }}
//                   />
//                 </div>

//                 {/* Step text */}
//                 <div
//                   style={{
//                     transform: `translateY(${24 * (1 - stepProgress)}px)`,
//                     opacity: stepProgress,
//                     transition: 'transform 0.5s, opacity 0.5s',
//                   }}
//                   className="f1-skew-reverse"
//                 >
//                   <div className="flex items-baseline gap-3 mb-2">
//                     <span className="font-display text-[10px] tracking-widest text-aston uppercase font-bold italic">{step.sub}</span>
//                   </div>
//                   <h3 className="font-display text-5xl text-white mb-4 leading-none uppercase italic font-black">{step.name}</h3>
//                   <p className="font-sans text-sm text-white/50 leading-relaxed max-w-[260px] italic border-l border-aston/20 pl-4">{step.desc}</p>
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       </section>
//     </>
//   );
// }















import { useRef, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const processSteps = [
  {
    id: '01',
    title: 'Requirement Analysis',
    label: 'Product Discovery',
    short: 'Understand business goals, user problems, and project scope.',
    desc: 'The process starts with requirement gathering, stakeholder alignment, and breaking ideas into clear product goals. This creates a strong foundation for Agile planning and reduces ambiguity before development begins.',
    tags: ['Stakeholder Input', 'Business Goals', 'User Stories'],
  },
  {
    id: '02',
    title: 'Sprint Planning',
    label: 'Scrum Framework',
    short: 'Convert priorities into sprint-ready tasks and technical direction.',
    desc: 'Using Scrum principles, features are prioritized in the backlog, estimated, and divided into sprint deliverables. This stage aligns design, backend, and frontend work with realistic timelines and team velocity.',
    tags: ['Backlog', 'Sprint Scope', 'Task Breakdown'],
  },
  {
    id: '03',
    title: 'Design & Architecture',
    label: 'System Blueprint',
    short: 'Define interfaces, flows, APIs, and scalable technical structure.',
    desc: 'Before coding, system architecture, UI flows, database decisions, and API contracts are mapped clearly. This ensures the application stays maintainable, scalable, and efficient across the full development lifecycle.',
    tags: ['UI Flow', 'API Design', 'Database Planning'],
  },
  {
    id: '04',
    title: 'Development',
    label: 'Iterative Build',
    short: 'Ship features in short cycles with constant collaboration.',
    desc: 'Features are developed in iterative sprints with continuous communication, code reviews, and modular implementation. This makes delivery faster while keeping the codebase flexible for future improvements.',
    tags: ['Agile Sprints', 'Code Review', 'Implementation'],
  },
  {
    id: '05',
    title: 'Testing & QA',
    label: 'Validation Cycle',
    short: 'Verify quality, fix issues, and confirm delivery readiness.',
    desc: 'Each sprint includes validation through testing, debugging, and review to ensure that requirements are correctly implemented. This helps maintain stability, usability, and confidence before release.',
    tags: ['Bug Fixing', 'QA Review', 'Validation'],
  },
  {
    id: '06',
    title: 'Deployment & Feedback',
    label: 'Continuous Improvement',
    short: 'Launch, monitor, and improve through iteration.',
    desc: 'After deployment, performance is monitored and feedback is collected for future sprint improvements. In Agile SDLC, release is not the end state but part of an ongoing optimization loop.',
    tags: ['Deployment', 'Monitoring', 'Iteration'],
  },
];

function ProgressRail({ activeIndex }) {
  return (
    <div className="relative h-full w-full">
      <div className="absolute left-4 top-0 h-full w-px bg-white/10" />
      <motion.div
        className="absolute left-4 top-0 w-px bg-[#00d2be] shadow-[0_0_18px_rgba(0,210,190,0.8)]"
        animate={{ height: `${((activeIndex + 1) / processSteps.length) * 100}%` }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      />
    </div>
  );
}

function StepNode({ step, index, activeIndex, onClick }) {
  const isActive = index === activeIndex;
  const isCompleted = index < activeIndex;

  return (
    <button
      onClick={() => onClick(index)}
      className="group relative w-full text-left"
    >
      <div className="grid grid-cols-[40px_1fr] gap-5">
        <div className="relative flex justify-center">
          <div
            className={`relative z-10 mt-2 h-8 w-8 rotate-45 border transition-all duration-300 ${isActive
                ? 'border-[#00d2be] bg-[#00d2be]/20 shadow-[0_0_20px_rgba(0,210,190,0.55)]'
                : isCompleted
                  ? 'border-[#00d2be]/60 bg-[#00d2be]/10'
                  : 'border-white/15 bg-white/5'
              }`}
          >
            <div
              className={`absolute inset-1 -rotate-45 text-[10px] font-bold flex items-center justify-center ${isActive || isCompleted ? 'text-[#00d2be]' : 'text-white/45'
                }`}
            >
              {step.id}
            </div>
          </div>
        </div>

        <div
          className={`rounded-[28px] border p-6 md:p-7 transition-all duration-300 ${isActive
              ? 'border-[#00d2be]/40 bg-[linear-gradient(180deg,rgba(0,210,190,0.12),rgba(255,255,255,0.03))] shadow-[0_24px_60px_rgba(0,0,0,0.28)]'
              : 'border-white/10 bg-white/[0.03] hover:border-white/20 hover:bg-white/[0.05]'
            }`}
        >
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.35em] text-[#00d2be]/80 font-semibold">
                {step.label}
              </p>
              <h3 className="mt-3 text-2xl md:text-3xl font-black uppercase italic text-white leading-none">
                {step.title}
              </h3>
              <p className="mt-4 max-w-2xl text-sm md:text-base leading-7 text-white/65">
                {step.short}
              </p>
            </div>

            <div className="rounded-full border border-white/10 bg-black/20 px-4 py-2 text-xs uppercase tracking-[0.25em] text-white/40">
              Phase {step.id}
            </div>
          </div>

          <AnimatePresence initial={false}>
            {isActive && (
              <motion.div
                initial={{ opacity: 0, height: 0, marginTop: 0 }}
                animate={{ opacity: 1, height: 'auto', marginTop: 20 }}
                exit={{ opacity: 0, height: 0, marginTop: 0 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="overflow-hidden"
              >
                <div className="border-t border-white/10 pt-5">
                  <p className="max-w-2xl text-sm md:text-base leading-7 text-white/75">
                    {step.desc}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-3">
                    {step.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[#00d2be]/20 bg-[#00d2be]/8 px-4 py-2 text-xs uppercase tracking-[0.18em] text-[#7df3e3]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </button>
  );
}

export default function Process() {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top center',
        end: `+=${processSteps.length * 220}`,
        scrub: 1,
        onUpdate: (self) => {
          const index = Math.min(
            Math.floor(self.progress * processSteps.length),
            processSteps.length - 1
          );
          setActiveIndex(index);
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative overflow-hidden bg-background py-24 md:py-32"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(0,210,190,0.16),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(0,111,98,0.18),transparent_32%)]" />
      <div className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(rgba(255,255,255,0.10)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.10)_1px,transparent_1px)] [background-size:64px_64px]" />
      <div className="absolute inset-y-0 right-0 w-[35vw] bg-[linear-gradient(90deg,transparent,rgba(0,210,190,0.06))]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10 lg:px-12">
        <div className="mb-14 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.42em] text-[#00d2be] italic">
              // Development Workflow
            </p>
            <h2 className="mt-4 text-4xl md:text-6xl font-black uppercase italic leading-none text-white">
              Agile process
              <span className="block text-white/45">engineered to deliver.</span>
            </h2>
          </div>

          <p className="max-w-2xl text-sm md:text-base leading-7 text-white/68">
            This section presents a structured software delivery flow based on Agile, Scrum, and SDLC principles, from requirement analysis to continuous deployment and iterative improvement.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-[120px_1fr_360px]">
          <div className="relative hidden lg:block">
            <ProgressRail activeIndex={activeIndex} />
          </div>

          <div className="space-y-5">
            {processSteps.map((step, index) => (
              <StepNode
                key={step.id}
                step={step}
                index={index}
                activeIndex={activeIndex}
                onClick={setActiveIndex}
              />
            ))}
          </div>

          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-[32px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.03))] p-7 backdrop-blur-md shadow-[0_30px_80px_rgba(0,0,0,0.35)]">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.35em] text-white/45">
                  Active Stage
                </span>
                <span className="rounded-full border border-[#00d2be]/20 bg-[#00d2be]/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-[#00d2be]">
                  {processSteps[activeIndex].id}
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -18 }}
                  transition={{ duration: 0.35 }}
                  className="mt-6"
                >
                  <p className="text-[11px] uppercase tracking-[0.32em] text-[#00d2be]/80">
                    {processSteps[activeIndex].label}
                  </p>
                  <h3 className="mt-3 text-3xl font-black uppercase italic text-white leading-none">
                    {processSteps[activeIndex].title}
                  </h3>
                  <p className="mt-5 text-sm leading-7 text-white/72">
                    {processSteps[activeIndex].desc}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="mt-8">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-white/45">
                    Lifecycle Progress
                  </span>
                  <span className="text-sm font-semibold text-[#00d2be]">
                    {Math.round(((activeIndex + 1) / processSteps.length) * 100)}%
                  </span>
                </div>

                <div className="h-2 w-full overflow-hidden rounded-full bg-white/8">
                  <motion.div
                    className="h-full rounded-full bg-[linear-gradient(90deg,#006f62,#00d2be)] shadow-[0_0_20px_rgba(0,210,190,0.45)]"
                    animate={{
                      width: `${((activeIndex + 1) / processSteps.length) * 100}%`,
                    }}
                    transition={{ duration: 0.45, ease: 'easeOut' }}
                  />
                </div>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-white/40">
                    Framework
                  </p>
                  <p className="mt-2 text-base font-bold text-white">Scrum</p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-white/40">
                    Model
                  </p>
                  <p className="mt-2 text-base font-bold text-white">Agile SDLC</p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-white/40">
                    Delivery
                  </p>
                  <p className="mt-2 text-base font-bold text-white">Iterative</p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-white/40">
                    Focus
                  </p>
                  <p className="mt-2 text-base font-bold text-white">Quality</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}