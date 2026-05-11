import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const projectsData = [
  {
    id: '01',
    title: 'YelpCamp',
    liveLink: 'https://github.com/MeerArsalanAli27/yelpamp_project',
    year: '2022',
    category: 'Full-Stack',
    tags: ['MERN', 'Node.js', 'Express'],
    description: 'A comprehensive camping review platform for discovering and sharing campsites with an intuitive user interface.',
  },
  {
    id: '02',
    title: 'AI Resume Analyzer',
    liveLink: 'https://github.com/MeerArsalanAli27/nextjs_resume_analyzer',
    year: '2023',
    category: 'AI',
    tags: ['Next.js', 'Langchain', 'AI'],
    description: 'Intelligent full-stack web application for parsing and analyzing resumes using LLMs and PDF processing.',
  },
  {
    id: '03',
    title: 'PDF Q&A System',
    liveLink: 'https://github.com/MeerArsalanAli27/RAG_QA_CHATBOT',
    year: '2025',
    category: 'AI',
    tags: ['Streamlit', 'Langchain', 'FAISS', 'OpenAI', 'Python'],
    description: 'RAG-based PDF Q&A System — upload a PDF, query it with AI-powered answers using OpenAI GPT and FAISS vector search.',
  },
];

const filters = ['All', 'Full-Stack', 'AI', 'Web'];

export default function Projects({ activeProjectIndex, setActiveProjectIndex }) {
  const [filter, setFilter] = useState('All');
  const containerRef = useRef(null);
  const sectionsRef = useRef([]);

  const filteredProjects = projectsData.filter(p => filter === 'All' || p.category === filter);

  useEffect(() => {
    sectionsRef.current.forEach((section, index) => {
      if (!section) return;
      ScrollTrigger.create({
        trigger: section,
        start: 'top center',
        end: 'bottom center',
        onToggle: (self) => {
          if (self.isActive) setActiveProjectIndex(index);
        },
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger && t.trigger.closest('#projects')) t.kill();
      });
    };
  }, [filteredProjects, setActiveProjectIndex]);

  return (
    <section id="projects" ref={containerRef} className="relative w-full min-h-screen">

      {/* Filter Bar */}
      <div className="sticky top-0 z-50 w-full py-4 sm:py-6 md:py-8 px-5 sm:px-8 md:px-12 flex justify-end pointer-events-none">
        <div className="flex gap-2 sm:gap-4 pointer-events-auto">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className="relative px-3 sm:px-4 py-1.5 sm:py-2 font-sans text-[10px] sm:text-xs tracking-widest uppercase hover-target text-white"
            >
              <span className="relative z-10">{f}</span>
              {filter === f && (
                <motion.div
                  layoutId="filter-pill"
                  className="absolute inset-0 border border-mclaren rounded-full z-0"
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Timeline */}
      <div className="w-full relative z-10 pointer-events-none">
        <AnimatePresence>
          {filteredProjects.map((project, i) => (
            <motion.div
              key={project.id}
              ref={(el) => (sectionsRef.current[i] = el)}
              layout
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.6 }}
              className="w-full min-h-[80vh] sm:min-h-[100vh] md:h-[120vh] flex items-center
                         px-5 sm:px-8 md:px-12 relative border-b border-white/5"
            >
              {/* Ghost number */}
              <div className="absolute left-3 sm:left-8 md:left-12 top-1/2 -translate-y-1/2
                              font-display text-[22vw] sm:text-[18vw] md:text-[15vw]
                              leading-none text-mclaren mix-blend-overlay
                              pointer-events-none select-none italic font-black">
                {project.id}
              </div>

              {/* On mobile: full width. On md+: right half */}
              <div className="w-full md:w-1/2 md:ml-auto flex flex-col
                              items-start md:items-end
                              text-left md:text-right
                              pointer-events-auto text-white">
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false, amount: 0.5 }}
                  transition={{ duration: 0.8 }}
                  className="space-y-4 sm:space-y-6 max-w-lg"
                >
                  <div className="font-display text-[10px] tracking-[0.4em] uppercase text-mclaren italic">
                    // Sector {project.id} &mdash; {project.year}
                  </div>

                  <h3 className="font-display text-white
                                 text-3xl sm:text-4xl md:text-5xl lg:text-7xl
                                 cursor-pointer italic uppercase f1-skew-reverse
                                 hover:text-mclaren transition-all duration-300">
                    {project.title}
                  </h3>

                  <div className="flex flex-wrap gap-2 sm:gap-3 justify-start md:justify-end">
                    {project.tags.map(tag => (
                      <span key={tag}
                        className="border border-mclaren/30 px-3 sm:px-4 py-1 text-[9px] sm:text-[10px]
                                   font-display uppercase italic tracking-widest
                                   bg-mclaren/5 hover:text-mclaren transition-all duration-300">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <p className="font-sans text-sm sm:text-base md:text-xl text-mclaren/80 italic leading-relaxed">
                    {project.description}
                  </p>

                  <div className="pt-4 sm:pt-8">
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-4 sm:gap-6 font-display
                                 text-[10px] sm:text-xs tracking-[0.3em] uppercase
                                 text-white hover:text-mclaren transition-all duration-300
                                 group hover-target bg-mclaren/5 hover:bg-mclaren/10
                                 px-5 sm:px-8 py-3 sm:py-4 f1-skew"
                    >
                      <span className="italic">view code</span>
                      <span className="w-8 sm:w-12 h-[2px] bg-mclaren group-hover:w-14 transition-all duration-300 relative">
                        <span className="absolute right-0 top-1/2 -translate-y-1/2 w-2.5 h-2.5 border-t-2 border-r-2 border-current rotate-45 transform origin-center" />
                      </span>
                    </a>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}
