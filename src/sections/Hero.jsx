import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Hero({ loaded }) {
  const containerRef = useRef(null);
  const firstNameRef = useRef(null);
  const lastNameRef = useRef(null);
  const roleRef = useRef(null);
  const videoRef = useRef(null);

  const splitText = (text) => {
    return text.split('').map((char, index) => (
      <span key={index} className="inline-block relative overflow-hidden">
        <motion.span
          className="inline-block"
          initial={{ y: '100%', opacity: 0 }}
          animate={loaded ? { y: '0%', opacity: 1 } : {}}
          transition={{
            duration: 0.8,
            ease: [0.76, 0, 0.24, 1],
            delay: index * 0.05 + 0.5,
          }}
        >
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      </span>
    ));
  };

  useEffect(() => {
    if (!loaded) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 1,
      },
    });

    tl.to([firstNameRef.current, lastNameRef.current, roleRef.current], {
      y: -100,
      opacity: 0,
      stagger: 0.1,
    });

    return () => tl.kill();
  }, [loaded]);

  useEffect(() => {
    if (!videoRef.current) return;
    videoRef.current.muted = true;
    videoRef.current.play().catch(() => { });
  }, []);

  const navLinks = ['Work', 'About', 'Contact'];

  return (
    <section
      ref={containerRef}
      className="relative w-full h-screen flex flex-col justify-between p-5 sm:p-8 md:p-12 z-10 overflow-hidden"
    >
      {/* F1 Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          className="w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/istockphoto-1170461113-640_adpp_iss.jpg"
        >
          <source src="/istockphoto-1170461113-640_adpp_is.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-red-950/30" />
      </div>

      {/* Driver Photo — hidden on small phones, shown sm+ */}
      <motion.div
        initial={{ opacity: 0, x: -50, rotateY: 30 }}
        animate={loaded ? { opacity: 1, x: 0, rotateY: 0 } : {}}
        transition={{ duration: 1.2, delay: 1, ease: 'easeOut' }}
        className="absolute left-4 sm:left-8 md:left-16 lg:left-24
                   top-1/2 -translate-y-1/2
                   w-28 sm:w-36 md:w-48 lg:w-60
                   aspect-[3/4] z-10 pointer-events-auto
                   hidden sm:block"
      >
        <div className="relative w-full h-full border-2 border-accent/30 p-1 f1-skew bg-carbon/20 backdrop-blur-sm shadow-2xl overflow-hidden group">
          <img
            src="/me.png"
            alt="Meer Arsalan Ali"
            className="w-full h-full object-cover transition-all duration-700 brightness-75 group-hover:brightness-100"
          />
          <div className="absolute inset-0 border-[1px] border-white/10 pointer-events-none" />
          <div className="absolute top-2 right-2 font-display text-[7px] sm:text-[8px] text-accent font-bold uppercase tracking-widest italic">
            ID: DRV_27_04
          </div>
          <div className="absolute bottom-2 left-2 font-display text-[9px] sm:text-[10px] text-white font-black uppercase italic tracking-tighter">
            PRO DRIVER
          </div>
          <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-accent" />
          <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-accent" />
        </div>
      </motion.div>

      {/* Top Section */}
      <div className="relative z-20 flex justify-between items-start w-full pointer-events-auto">
        <h1
          className="font-display leading-[0.85] tracking-tighter text-white italic uppercase
                     text-4xl xs:text-5xl sm:text-6xl md:text-8xl lg:text-[9rem] xl:text-[10rem]
                     sm:ml-40 md:ml-52 lg:ml-64"
        >
          <div ref={firstNameRef} className="overflow-hidden f1-skew">
            {splitText('MEER')}
          </div>
          <div ref={lastNameRef} className="overflow-hidden ml-6 sm:ml-12 md:ml-20 text-accent f1-skew">
            {splitText('ARSALAN ALI')}
          </div>
        </h1>

        {/* Nav — hidden on mobile, visible md+ */}
        <nav className="hidden md:flex gap-6 lg:gap-8 text-white font-sans text-xs lg:text-sm tracking-widest mt-4 uppercase italic">
          {navLinks.map((link, i) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="group relative overflow-hidden pb-1 hover-target"
            >
              <span className="absolute -top-4 left-0 text-[10px] opacity-0 group-hover:opacity-100 group-hover:top-0 transition-all duration-300 text-accent">
                {i + 1}
              </span>
              <span className="block transform transition-transform duration-300 group-hover:translate-y-4">
                {link}
              </span>
              <span className="absolute bottom-0 left-0 w-full h-[2px] bg-accent transform scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 ease-out" />
            </a>
          ))}
        </nav>

        {/* Mobile nav — hamburger-style compact links */}
        <nav className="flex md:hidden gap-3 text-white font-sans text-[10px] tracking-widest uppercase italic mt-1">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-white/70 hover:text-accent transition-colors duration-300"
            >
              {link}
            </a>
          ))}
        </nav>
      </div>

      {/* Bottom Section */}
      <div className="relative z-20 flex justify-between items-end w-full pointer-events-auto text-white">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={loaded ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1, delay: 1.5 }}
          className="font-display text-[10px] sm:text-xs tracking-[0.2em] sm:tracking-[0.3em] uppercase opacity-70 mb-3 sm:mb-4 italic"
        >
          GP EDITION &mdash; 2026
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={loaded ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 2 }}
          className="absolute left-1/2 bottom-6 sm:bottom-8 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="font-display text-[9px] sm:text-[10px] tracking-[0.4em] sm:tracking-[0.5em] uppercase text-accent animate-pulse">
            Scroll TO EXPLORE
          </span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          >
            <ArrowDown size={18} className="text-white" />
          </motion.div>
        </motion.div>

        <motion.div
          ref={roleRef}
          initial={{ opacity: 0, y: 20 }}
          animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 1.2 }}
          className="font-sans text-[10px] sm:text-sm md:text-base text-right max-w-[140px] sm:max-w-xs mb-3 sm:mb-4 italic uppercase tracking-wider"
        >
          High-Performance <br /> Full Stack Engineer
        </motion.div>
      </div>
    </section>
  );
}
