import { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

export default function Cursor() {
  const [isHovered, setIsHovered] = useState(false);

  // useSpring mule cursor chi movement "buttery smooth" hote
  const mouseX = useSpring(0, { damping: 30, stiffness: 250 });
  const mouseY = useSpring(0, { damping: 30, stiffness: 250 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      // Setting spring values directly
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      // Precision check for interactive elements
      const isPointer = 
        window.getComputedStyle(target).cursor === 'pointer' || 
        target.tagName === 'BUTTON' || 
        target.closest('a') ||
        target.closest('.magnetic-element'); // Custom class check
        
      setIsHovered(isPointer);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [mouseX, mouseY]);

  return (
    <motion.div 
      className="fixed top-0 left-0 rounded-full pointer-events-none z-[999] hidden md:block border-2 border-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.4)] mix-blend-difference"
      style={{
        x: mouseX,
        y: mouseY,
        // Centering logic using transform for better performance
        translateX: "-50%",
        translateY: "-50%",
      }}
      animate={{ 
        width: isHovered ? 80 : 20,           
        height: isHovered ? 80 : 20,
        backgroundColor: isHovered ? "rgba(34, 211, 238, 0.15)" : "transparent",
        borderWidth: isHovered ? "1px" : "2px"
      }}
      transition={{ 
        type: 'spring', 
        damping: 25, 
        stiffness: 200, 
        mass: 0.2 // Reduced mass for snappier feel
      }}
    />
  );
}