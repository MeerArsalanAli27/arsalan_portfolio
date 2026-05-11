import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [isProjectHovered, setIsProjectHovered] = useState(false);

  useEffect(() => {
    const moveCursor = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e) => {
      if (
        e.target.closest('.hover-project') ||
        e.target.classList.contains('hover-project')
      ) {
        setIsProjectHovered(true);
        setIsHovered(false);
      } else if (
        e.target.tagName.toLowerCase() === 'a' ||
        e.target.tagName.toLowerCase() === 'button' ||
        e.target.closest('a') ||
        e.target.closest('button') ||
        e.target.classList.contains('hover-target')
      ) {
        setIsHovered(true);
        setIsProjectHovered(false);
      } else {
        setIsHovered(false);
        setIsProjectHovered(false);
      }
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <motion.div
      className="fixed top-0 left-0 rounded-full pointer-events-none z-[100] flex items-center justify-center overflow-hidden"
      animate={{
        x: position.x - (isProjectHovered ? 40 : (isHovered ? 24 : 6)),
        y: position.y - (isProjectHovered ? 40 : (isHovered ? 24 : 6)),
        width: isProjectHovered ? 80 : (isHovered ? 48 : 12),
        height: isProjectHovered ? 80 : (isHovered ? 48 : 12),
        backgroundColor: (isHovered || isProjectHovered) ? 'transparent' : '#e10600',
        border: (isHovered || isProjectHovered) ? '2px solid #e10600' : 'none',
        boxShadow: (isHovered || isProjectHovered) ? '0 0 20px rgba(225,6,0,0.5)' : 'none',
      }}
      transition={{
        type: 'spring',
        damping: 30,
        stiffness: 400,
        mass: 0.5,
      }}
    >
      <motion.span
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: isProjectHovered ? 1 : 0, scale: isProjectHovered ? 1 : 0 }}
        className="text-[#e10600] font-display text-[9px] tracking-widest uppercase font-black italic"
      >
        DATA
      </motion.span>
    </motion.div>
  );
}
