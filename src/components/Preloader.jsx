import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function Preloader() {
  const [dimension, setDimension] = useState({width: 0, height: 0});
  const [counter, setCounter] = useState(0);

  useEffect(() => {
    setDimension({width: window.innerWidth, height: window.innerHeight});
    
    // Fast counter simulation
    const interval = setInterval(() => {
      setCounter(prev => (prev < 100 ? prev + 1 : 100));
    }, 20);

    return () => clearInterval(interval);
  }, []);

  const slideUp = {
    initial: { top: 0 },
    exit: {
      top: "-100vh",
      transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.2 }
    }
  };

  return (
    <motion.div 
      variants={slideUp} 
      initial="initial" 
      exit="exit" 
      className="fixed inset-0 flex items-center justify-center z-[9999] bg-dennis-black text-dennis-white"
    >
      <div className="flex flex-col items-center">
        <div className="flex items-center gap-2 mb-4">
            <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
            <p className="text-sm uppercase tracking-widest font-medium">Omkar Shinde</p>
        </div>
        <h1 className="text-9xl font-bold italic">{counter}%</h1>
      </div>
    </motion.div>
  );
}