import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Magnetic from '../components/Magnetic';
import ProjectCard from '../components/ProjectCard';

export default function Work() {
    const allProjects = [
        {
            title: "MERN Task App",
            category: "Full Stack Development",
            link: "https://github.com/omkarshinde1/mern-task-app",
            live: "https://spiffy-lamington-850bed.netlify.app/login" // Tumchi link ithe taka [cite: 31]
        },
        {
            title: "Car Rental Website",
            category: "Angular Framework",
            link: "https://github.com/omkarshinde1/Car-Rental-Project",
            live: "https://shriswamisamarthtoursandtravels.netlify.app/" // Jar WhatsApp integration live asel tar link dya [cite: 30, 33]
        },
        {
            title: "To-Do List",
            category: "Design & Interaction",
            link: "https://github.com/omkarshinde1/Todo-List",
            live: "#"
        },
        // Tumhi ithe kitihi projects add karu shakta
    ];

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen text-white p-6 md:p-10"
        >
            <nav className="flex justify-between items-center mb-20">
                <Magnetic><Link to="/" className="uppercase font-bold tracking-tighter">← Home</Link></Magnetic>
                <span className="text-gray-500 uppercase text-xs tracking-[0.4em]">Archive / 2024-2026</span>
            </nav>

            <header className="mb-20">
                <h1 className="text-[12vw] uppercase font-bold tracking-tighter leading-[0.8]">
                    Selected <br /> <span className="text-cyan-400">Works</span>
                </h1>
            </header>

            <section className="flex flex-col gap-4">
                {allProjects.map((project, index) => (
                    <ProjectCard key={index} {...project} />
                ))}
            </section>

            <footer className="mt-40 pb-10 text-center border-t border-white/10 pt-10">
                <p className="text-gray-500 uppercase text-xs tracking-widest">More coming soon on GitHub</p>
            </footer>
        </motion.div>
    );
}