import { motion } from 'framer-motion';

export default function ProjectCard({ title, category, link, live }) {
  return (
    <motion.div 
      role="button"
      tabIndex={0}
      aria-label={`View project ${title}`}
      // Default click logic: Jar Live link asel tar ti ughdel, nasel tar GitHub
      onClick={() => window.open(live && live !== "#" ? live : link, "_blank")}
      onKeyDown={(e) => e.key === 'Enter' && window.open(live && live !== "#" ? live : link, "_blank")}
      
      className="group relative flex justify-between items-center py-12 px-8 border border-white/5 bg-white/0 hover:bg-white/5 backdrop-blur-sm transition-all duration-700 ease-out cursor-pointer rounded-2xl mb-4 overflow-hidden"
      whileHover={{ scale: 1.01 }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
    >
      {/* 1. RGB Gradient Glow Background */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-gradient-to-r from-cyan-500/15 via-purple-500/10 to-transparent" />
      
      {/* 2. Text Content Logic */}
      <div className="relative z-10 flex flex-col">
        <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-tighter group-hover:tracking-normal transition-all duration-500 text-white/80 group-hover:text-white leading-none">
          {title}
        </h2>
        <div className="flex items-center gap-4 mt-3">
          <span className="text-cyan-400 font-mono text-xs md:text-sm opacity-60 group-hover:opacity-100 transition-all tracking-widest uppercase">
            // {category}
          </span>
          {/* GitHub Small Badge */}
          <span 
            onClick={(e) => { e.stopPropagation(); window.open(link, "_blank"); }}
            className="text-[10px] border border-white/20 px-2 py-0.5 rounded text-gray-500 hover:text-white hover:border-white transition-colors"
          >
            Source Code
          </span>
        </div>
      </div>
      
      {/* 3. Interactive Arrow Icon (Live Link Trigger) */}
      <div className="relative z-10 flex flex-col items-center gap-2">
        <div className="p-3 md:p-5 rounded-full border border-white/10 group-hover:border-cyan-400 group-hover:bg-cyan-400/10 group-hover:rotate-45 transition-all duration-500 text-white group-hover:text-cyan-400">
          <span className="text-2xl md:text-3xl font-light">↗</span>
        </div>
        {live && live !== "#" && (
          <span className="text-[8px] uppercase tracking-[0.2em] text-cyan-400 font-bold opacity-0 group-hover:opacity-100 transition-opacity">
            Live
          </span>
        )}
      </div>

      {/* 4. Subtle Border Bottom Shine */}
      <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent group-hover:w-full transition-all duration-700" />
    </motion.div>
  );
}