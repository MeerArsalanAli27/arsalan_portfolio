import { useRef, useEffect, useState, useCallback } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { motion, AnimatePresence } from 'framer-motion';
import * as THREE from 'three';
import { useLazyCanvas } from '../hooks/useLazyCanvas';

// ─── 3D Background sculpture ───────────────────────────────────────────────────
function BackgroundSculpture({ mouse }) {
  const groupRef = useRef();

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.08;
    // Mouse parallax
    groupRef.current.position.x = THREE.MathUtils.lerp(
      groupRef.current.position.x, mouse.current.x * 1.5, delta * 2
    );
    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y, mouse.current.y * -0.8, delta * 2
    );
  });

  return (
    <group ref={groupRef} scale={[3.5, 3.5, 3.5]}>
      {/* Outer wireframe torus knot */}
      <mesh>
        <torusKnotGeometry args={[1, 0.32, 180, 20, 2, 3]} />
        <meshBasicMaterial color="#e10600" wireframe transparent opacity={0.06} />
      </mesh>
      {/* Inner solid (very transparent) */}
      <mesh>
        <torusKnotGeometry args={[1, 0.28, 180, 20, 2, 3]} />
        <meshStandardMaterial
          color="#e10600"
          transparent opacity={0.04}
          metalness={1} roughness={0.2}
        />
      </mesh>
    </group>
  );
}

// ─── Floating label input ──────────────────────────────────────────────────────
function FloatInput({ label, type = 'text', name, value, onChange, as: As = 'input', children }) {
  const [focused, setFocused] = useState(false);
  const filled = value && value.length > 0;

  return (
    <div className="relative mb-8 group">
      <label
        className="absolute left-0 font-display text-xs tracking-widest uppercase transition-all duration-300 pointer-events-none"
        style={{
          top: focused || filled ? '-18px' : As === 'textarea' ? '12px' : '12px',
          fontSize: focused || filled ? '9px' : '11px',
          color: focused ? '#e10600' : 'rgba(255,255,255,0.4)',
          transform: focused || filled ? 'translateY(0)' : 'translateY(0)',
        }}
      >
        {label}
      </label>

      {As === 'select' ? (
        <select
          name={name} value={value} onChange={onChange}
          onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
          className="w-full bg-transparent text-white font-sans text-sm pt-3 shadow-none border-0 outline-none appearance-none"
          style={{ borderBottom: `1px solid ${focused ? '#e10600' : 'rgba(255,255,255,0.15)'}`, transition: 'border-color 0.3s' }}
        >
          {children}
        </select>
      ) : As === 'textarea' ? (
        <textarea
          name={name} value={value} onChange={onChange} rows={4}
          onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
          className="w-full bg-transparent text-white font-sans text-sm pt-4 pb-2 outline-none resize-none"
          style={{ borderBottom: `1px solid ${focused ? '#e10600' : 'rgba(255,255,255,0.15)'}`, transition: 'border-color 0.3s' }}
        />
      ) : (
        <input
          type={type} name={name} value={value} onChange={onChange}
          onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
          className="w-full bg-transparent text-white font-sans text-sm pt-3 pb-2 outline-none"
          style={{ borderBottom: `1px solid ${focused ? '#e10600' : 'rgba(255,255,255,0.15)'}`, transition: 'border-color 0.3s' }}
        />
      )}
    </div>
  );
}

// ─── Character-by-character assembler ─────────────────────────────────────────
function CharAssemble({ text }) {
  const [visible, setVisible] = useState(0);
  useEffect(() => {
    let i = 0;
    const iv = setInterval(() => { i++; setVisible(i); if (i >= text.length) clearInterval(iv); }, 40);
    return () => clearInterval(iv);
  }, [text]);
  return (
    <span>
      {text.split('').map((ch, i) => (
        <span key={i} style={{ opacity: i < visible ? 1 : 0, transition: 'opacity 0.1s' }}>
          {ch}
        </span>
      ))}
    </span>
  );
}


let links = [{ icon: 'IN', label: 'LinkedIn', href: 'https://www.linkedin.com/in/meer-arsalan-ali-852a632b6/' },
{ icon: 'GH', label: 'GitHub', href: 'https://github.com/MeerArsalanAli27' }]



// ─── Main Contact Section ──────────────────────────────────────────────────────
export default function Contact() {
  const mouse = useRef({ x: 0, y: 0 });
  const [form, setForm] = useState({ name: '', email: '', type: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [lazyRef, isCanvasVisible] = useLazyCanvas('200px');

  useEffect(() => {
    const onMove = (e) => {
      mouse.current = {
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      };
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const copyEmail = () => {
    navigator.clipboard.writeText('meerarsalanali27@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <section
        id="contact"
        ref={lazyRef}
        className="relative w-full min-h-screen overflow-hidden pointer-events-auto bg-background"
      >
        {/* ── 3D Background ── */}
        <div className="absolute inset-0 z-0 pointer-events-none bg-accent/5" />

        {/* ── Content ── */}
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 md:px-12 pt-16 sm:pt-20 md:pt-24 pb-20 sm:pb-28 md:pb-32">

          {/* ── Headline ── */}
          <div className="mb-20">
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
            >
              <h2 className="font-display text-white leading-none italic uppercase">
                <span
                  className="block font-light tracking-tight"
                  style={{ fontSize: 'clamp(2rem, 5vw, 4rem)' }}
                >
                  LET'S BUILD
                </span>
                <span
                  className="block text-ferrari font-black"
                  style={{ fontSize: 'clamp(3.5rem, 9vw, 10rem)', letterSpacing: '-0.02em' }}
                >
                  SOMETHING.
                </span>
              </h2>
            </motion.div>
          </div>

          {/* ── Two columns ── */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">

            {/* LEFT — Form
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
            >
              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, y: -20, filter: 'blur(10px)', transition: { duration: 0.6 } }}
                  >
                    <FloatInput className="bg-red-500" label="Your Name" name="name" value={form.name} onChange={handleChange} />
                    <FloatInput className="text-red-500" label="Email Address" type="email" name="email" value={form.email} onChange={handleChange} />
                    <FloatInput className="text-red-500" label="Project Type" name="type" value={form.type} onChange={handleChange} as="select">
                      <option value="" />
                      <option value="web" style={{ color: '#dd0f0fff' }}>Web Application</option>
                      <option value="brand" style={{ color: '#dd0f0fff' }}>AI Agent</option>
                      <option value="3d" style={{ color: '#dd0f0fff' }}>3D Design / Development</option>
                      <option value="motion" style={{ color: '#dd0f0fff' }}>Motion Design</option>
                      <option value="other" style={{ color: '#dd0f0fff' }}>Other</option>
                    </FloatInput>
                    <FloatInput label="Tell me about your project" name="message" value={form.message} onChange={handleChange} as="textarea" style={{ color: '#dd0f0fff' }} />

                    <button
                      type="submit"
                      className="group relative w-full py-6 bg-ferrari font-display text-sm tracking-[0.3em] uppercase text-white overflow-hidden f1-skew mt-4 hover-target shadow-[0_10px_30px_rgba(225,6,0,0.3)]"
                    >
                      <span className="relative z-10 italic font-black">
                        PUNCH IT →
                      </span>
                      <div className="absolute inset-0 bg-white transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out z-0 opacity-20" />
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="py-20"
                  >
                    <p className="font-display italic text-white text-3xl mb-4 uppercase font-black">
                      <CharAssemble text="GRID POSITION SECURED." />
                    </p>
                    <p className="font-sans text-sm text-white/50 uppercase tracking-widest">
                      <CharAssemble text="WE'LL SEE YOU AT THE STARTING LINE." />
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div> */}

            {/* RIGHT — Info */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, delay: 0.15, ease: [0.76, 0, 0.24, 1] }}
              className="flex flex-col justify-between"
            >
              <div className="space-y-10">
                {/* Availability */}
                <div className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="font-display text-xs tracking-widest text-green-400 uppercase italic font-bold">Pit Lane Open</span>
                </div>

                {/* Email */}
                <div>
                  <p className="font-display text-xs tracking-widest uppercase text-white/40 mb-2 italic">Telemetry / Email</p>
                  <button
                    onClick={copyEmail}
                    className="font-display text-base sm:text-xl md:text-2xl text-white hover:text-accent transition-colors duration-300 group flex items-center gap-2 sm:gap-3 hover-target uppercase italic font-black break-all text-left"
                  >
                    meerarsalanali27@gmail.com
                    <span className="font-display text-[10px] sm:text-xs tracking-widest text-white/30 group-hover:text-accent transition-colors duration-300 shrink-0">
                      {copied ? '✓ Copied!' : 'Copy'}
                    </span>
                  </button>
                </div>




                {/* Location */}

                <div>
                  <p className="font-display text-xs tracking-widest uppercase text-white/40 mb-2 italic">Location / Base</p>
                  <p className="font-display text-sm text-white flex items-center gap-2 uppercase italic font-bold">
                    📍 USA
                  </p>
                </div>



                {/* Socials */}
                <div>
                  <p className="font-display text-xs tracking-widest uppercase text-white/40 mb-4 italic">Connect / Socials</p>
                  <div className="flex gap-6">
                    {links.map((s) => (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={s.label}
                        className="group flex flex-col items-center gap-1 hover-target"
                      >
                        <div
                          className="w-10 h-10 border border-white/15 flex items-center justify-center font-display text-xs text-white/50 group-hover:text-accent group-hover:border-accent transition-all duration-300 f1-skew"
                        >
                          <span className="f1-skew-reverse text-red-500">{s.icon}</span>
                        </div>
                        <span className="font-display text-[9px] tracking-widest uppercase text-white group-hover:text-white/60 transition-colors italic font-bold">{s.label}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Footer Strip ── */}
      <footer className="relative w-full border-t border-accent/20 pointer-events-auto overflow-hidden">
        {/* Marquee */}
        <div className="w-full overflow-hidden border-b border-white/5 py-3 sm:py-4">
          <div className="flex whitespace-nowrap animate-marquee">
            {Array(4).fill(null).map((_, i) => (
              <span key={i} className="font-display text-[9px] sm:text-[10px] tracking-[0.3em] sm:tracking-[0.4em] uppercase text-red-500/60 mx-5 sm:mx-8 italic font-bold">
                contact me &nbsp;·&nbsp; lets connect &nbsp;·&nbsp; lets collaborate &nbsp;·&nbsp; lets build something amazing &nbsp;·&nbsp;
              </span>
            ))}
          </div>
        </div>

        {/* Footer bar */}
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 py-6 sm:py-8
                        flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6 text-center sm:text-left">
          <span className="font-display text-sm sm:text-base md:text-xl tracking-widest text-red-500 uppercase italic font-bold">
            © 2026 Grand Prix Edition
          </span>

          <span className="font-display italic text-white font-black text-sm sm:text-base md:text-xl tracking-tight uppercase">
            MEER ARSALAN ALI
          </span>

          <div className="flex gap-4 sm:gap-8">
            {links.map(s => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer"
                className="font-display text-sm sm:text-base md:text-xl tracking-widest uppercase hover:text-accent transition-colors duration-300 hover-target italic font-bold text-red-500">
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </>
  );
}
