import { motion } from 'framer-motion';
import { Globe } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import Lenis from 'lenis';

// Component Imports
import Magnetic from '../components/Magnetic';
import ProjectCard from '../components/ProjectCard';

export default function Home() {
    const GITHUB_URL = "https://github.com/omkarshinde1";

    const projects = [
        {
            title: "MERN Task App",
            category: "Full Stack Development",
            link: "https://github.com/omkarshinde1/mern-task-app",
            live: "https://spiffy-lamington-850bed.netlify.app/login"
        },
        {
            title: "Car Rental Website",
            category: "Angular Framework",
            link: "https://github.com/omkarshinde1/Car-Rental-Project",
            live: "https://shriswamisamarthtoursandtravels.netlify.app/"
        },
        {
            title: "To-Do List",
            category: "Design & Interaction",
            link: "https://github.com/omkarshinde1/Todo-List",
            live: "#"
        },
    ];

    const socialLinks = [
        { name: 'Instagram', url: 'https://www.instagram.com/omkarshindee_07/' },
        { name: 'LinkedIn', url: 'https://www.linkedin.com/in/omkar-shinde-584223256/' },
        { name: 'GitHub', url: 'https://github.com/omkarshinde1' },
    ];

    useEffect(() => {
        const lenis = new Lenis();
        function raf(time) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }
        requestAnimationFrame(raf);
        return () => lenis.destroy();
    }, []);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
        >
            {/* Navigation - Toggle Button Removed */}
            <nav className="flex justify-between items-center p-6 md:p-10 font-medium text-white">
                <Magnetic>
                    <Link to="/" className="cursor-pointer font-bold tracking-tighter uppercase text-sm md:text-base">
                        © Code by Omkar
                    </Link>
                </Magnetic>
                <div className="flex gap-6 md:gap-10 text-xs md:text-sm uppercase tracking-widest font-bold">
                    <Magnetic><Link to="/work" className="px-2 text-white">Work</Link></Magnetic>
                    <Magnetic><Link to="/about" className="px-2 text-white">About</Link></Magnetic>
                    <Magnetic><Link to="/contact" className="px-2 text-white">Contact</Link></Magnetic>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="min-h-[85vh] flex flex-col justify-end px-6 md:px-10 pb-20">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10 text-white">
                    <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-5 md:p-6 rounded-full flex items-center gap-4">
                        <Globe className="text-cyan-400 animate-spin-slow" size={18} />
                        <span className="text-[10px] md:text-xs font-bold uppercase tracking-[0.2em]">
                            Available for Projects 2026
                        </span>
                    </div>
                    <h1 className="text-[16vw] md:text-[12vw] leading-[0.8] tracking-tighter">
                        OMKAR <br /> SHINDE
                    </h1>
                </div>
            </section>

            {/* Project List Section */}
            <section className="px-6 md:px-10 py-20">
                <div className="flex flex-col border-t border-white/10">
                    <p className="py-10 uppercase text-[10px] font-black text-gray-500 tracking-[0.4em]">Recent Work</p>
                    <div className="flex flex-col gap-2 text-white">
                        {projects.map((project, index) => (
                            <ProjectCard key={index} {...project} />
                        ))}
                    </div>
                </div>

                <div className="flex justify-center mt-32">
                    <Magnetic>
                        <button
                            onClick={() => window.open(GITHUB_URL, "_blank")}
                            className="bg-white text-black w-40 h-40 md:w-52 md:h-52 rounded-full text-base md:text-lg font-black hover:bg-cyan-400 transition-all duration-500 uppercase tracking-tighter shadow-2xl shadow-cyan-500/20"
                        >
                            More <br /> Work
                        </button>
                    </Magnetic>
                </div>
            </section>

            {/* Footer */}
            <footer className="min-h-screen flex flex-col justify-between p-6 md:p-10 border-t border-white/10 mt-20 text-white">
                <div className="pt-20">
                    <h2 className="text-[14vw] md:text-[10vw] font-bold leading-none uppercase tracking-tighter">
                        Let's work <br /> <span className="text-cyan-400">together</span>
                    </h2>
                </div>
                <div className="flex flex-col md:flex-row justify-between items-center pt-10 gap-8 border-t border-white/5">
                    <div className="flex gap-8 text-gray-400">
                        {socialLinks.map((social) => (
                            <Magnetic key={social.name}>
                                <span onClick={() => window.open(social.url, "_blank")} className="cursor-pointer hover:text-cyan-400 transition-colors uppercase text-[10px] font-black tracking-widest">
                                    {social.name}
                                </span>
                            </Magnetic>
                        ))}
                    </div>
                    <span className="text-gray-600 uppercase text-[10px] font-bold tracking-widest">
                        © 2026 Omkar Ashok Shinde
                    </span>
                </div>
            </footer>
        </motion.div>
    );
}