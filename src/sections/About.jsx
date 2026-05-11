import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, animate } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Counter = ({ from, to, duration, suffix }) => {
  const nodeRef = useRef();

  useEffect(() => {
    const node = nodeRef.current;
    const controls = animate(from, to, {
      duration: duration,
      onUpdate(value) {
        node.textContent = Math.round(value).toString().padStart(2, '0') + (suffix ? ' ' + suffix : '');
      },
    });
    return () => controls.stop();
  }, [from, to, duration, suffix]);

  return <span ref={nodeRef} />;
};

export default function About() {
  const containerRef = useRef(null);
  const textContainerRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    const isMobile = window.innerWidth < 768;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: triggerRef.current,
        start: 'top top',
        end: isMobile ? '+=80%' : '+=150%',
        pin: true,
        pinSpacing: true,
        scrub: 1,
      },
    });

    const texts = textContainerRef.current.children;
    gsap.fromTo(
      texts,
      { x: 60, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        stagger: 0.1,
        scrollTrigger: {
          trigger: triggerRef.current,
          id: 'about-reveal',
          start: 'top center',
          end: 'center center',
          scrub: 1,
        },
      }
    );

    return () => {
      tl.kill();
      ScrollTrigger.getById('about-reveal')?.kill();
    };
  }, []);

  const skills = [
    'MERN Stack', 'Next.js', 'tensorflow', 'pytorch', 'langchain', 'AWS', 'Docker', 'Kubernetes', 'Langchain', 'React',
    'MERN Stack', 'Next.js', 'tensorflow', 'pytorch', 'langchain', 'AWS', 'Docker', 'Kubernetes', 'Langchain', 'React',
  ];

  return (
    <section ref={triggerRef} className="relative w-full h-screen flex items-center z-10 bg-background overflow-hidden">
      <div
        ref={containerRef}
        className="w-full max-w-7xl mx-auto px-5 sm:px-8 md:px-12 flex flex-col md:flex-row h-full pointer-events-auto"
      >
        {/* Photo — hidden on mobile, shown md+ as left panel */}
        <div className="hidden md:flex w-full md:w-[45%] lg:w-[55%] h-full items-center justify-center relative z-0 py-12">
          <div className="relative w-3/4 md:w-2/3 h-4/5 border-2 border-accent/30 p-1 f1-skew shadow-2xl overflow-hidden group">
            <img
              src="/me.png"
              alt="Meer Arsalan Ali"
              className="w-full h-full object-cover transition-all duration-700 brightness-75 group-hover:brightness-100"
            />
            <div className="absolute inset-0 border-[1px] border-white/10 pointer-events-none" />
            <div className="absolute top-2 right-2 font-display text-[8px] text-accent font-bold uppercase tracking-widest italic">
              ID: DRV_27_04
            </div>
            <div className="absolute bottom-2 left-2 font-display text-[10px] text-white font-black uppercase italic tracking-tighter">
              PRO DRIVER
            </div>
            <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-accent" />
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-accent" />
          </div>
        </div>

        {/* Right / full-width content panel */}
        <div className="w-full md:w-[55%] lg:w-[45%] h-full flex flex-col justify-center relative z-10 border-l-0 md:border-l-4 border-mercedes pl-0 md:pl-8 lg:pl-12 pt-16 md:pt-0">
          <div ref={textContainerRef} className="space-y-5 sm:space-y-6 md:space-y-8">
            <h4 className="font-display text-sm sm:text-base md:text-xl tracking-[0.3em] sm:tracking-[0.4em] uppercase text-mercedes italic">
              // Silver Arrows Profile
            </h4>

            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-tight text-white uppercase italic">
              ENGINEERED FOR<br className="text-white" />PEAK EFFICIENCY.
            </h2>

            <div className="space-y-4 text-white font-sans text-sm md:text-base leading-relaxed italic border-l border-mercedes/20 pl-4 md:pl-6">
              <p>
                I am a high-velocity Full Stack Developer specializing in the MERN Stack, Next.js, TensorFlow, PyTorch, and LangChain. I build digital engines that are aerodynamic, scalable, and optimized for peak efficiency.
              </p>
              <p className="hidden sm:block">
                My approach combines the precision of a pit crew with the vision of a lead strategist, bridging sophisticated frontend aesthetics and high-torque backend systems.
              </p>
            </div>

            {/* Counters */}
            <div className="pt-2 flex gap-5 sm:gap-8 font-display text-white">
              <div className="flex flex-col">
                <span className="text-2xl sm:text-3xl text-mercedes italic"><Counter from={0} to={3} duration={2} suffix="" /></span>
                <span className="text-[9px] sm:text-[10px] tracking-widest uppercase mt-1 sm:mt-2 opacity-70">Projects</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl sm:text-3xl text-mercedes italic"><Counter from={0} to={6} duration={2} suffix="+" /></span>
                <span className="text-[9px] sm:text-[10px] tracking-widest uppercase mt-1 sm:mt-2 opacity-70">Languages</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl sm:text-3xl text-mercedes italic"><Counter from={0} to={1} duration={2} suffix="" /></span>
                <span className="text-[9px] sm:text-[10px] tracking-widest uppercase mt-1 sm:mt-2 opacity-70">Internship</span>
              </div>
            </div>

            {/* CV Button */}
            <div className="pt-4 sm:pt-6">
              <a
                href="/updated resume meer arsalan ali.pdf"
                download
                className="inline-block relative px-6 sm:px-10 py-3 sm:py-4 bg-mercedes text-white font-display text-[10px] sm:text-xs tracking-widest uppercase overflow-hidden group hover-target f1-skew"
              >
                <span className="relative z-10 italic">Download Specs (CV)</span>
                <div className="absolute inset-0 bg-white transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out z-0 opacity-20" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Marquee Ticker */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden border-t border-mercedes/30 bg-carbon py-3 sm:py-4 pointer-events-auto">
        <div className="flex whitespace-nowrap animate-marquee hover:pause">
          {skills.map((skill, index) => (
            <div key={index} className="flex items-center mx-4 sm:mx-6">
              <span className="text-mercedes font-display text-[10px] sm:text-xs mr-3 sm:mr-4 font-bold">RPM 12000</span>
              <span className="font-display text-base sm:text-lg md:text-xl italic text-white font-black uppercase">{skill}</span>
              <span className="mx-3 sm:mx-4 text-white/20">|</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
