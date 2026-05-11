import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Magnetic from '../components/Magnetic';

export default function About() {
    const skills = ["MongoDB", "Express.js", "React.js", "Node.js", "JavaScript", "REST APIs", "JWT Auth", "Git/GitHub"];

    const experience = [
        {
            company: "HCL Tech",
            role: "Full Stack Java Intern",
            duration: "Jun 2025 - Aug 2025",
            desc: "Worked on REST API development and backend logic integration."
        }
    ];

    const certifications = [
        { title: "Full Stack Web Development", issuer: "Talent Battle", year: "2026" },
        { title: "MongoDB Developer Toolkit", issuer: "GeeksforGeeks", year: "2024" }
    ];

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen text-white p-6 md:p-10"
        >
            {/* Navigation */}
            <nav className="mb-20">
                <Magnetic>
                    <Link to="/" className="uppercase font-bold tracking-tighter hover:text-cyan-400 transition-colors">
                        ← Home
                    </Link>
                </Magnetic>
            </nav>

            {/* Intro Section */}
            <section className="mb-32">
                <h1 className="text-[12vw] uppercase font-bold tracking-tighter leading-[0.8] mb-10">
                    Digital <br /> <span className="text-cyan-400">Architect</span>
                </h1>
                <p className="text-xl md:text-3xl max-w-3xl text-gray-400 leading-relaxed">
                    I am Omkar Shinde, a Full Stack Developer passionate about building scalable
                    applications using the <span className="text-white">MERN Stack</span>.
                    Focused on creating efficient, user-friendly, and secure digital experiences.
                </p>
            </section>

            {/* Tech Stack Grid */}
            <section className="mb-32">
                <h3 className="text-xs uppercase tracking-[0.4em] text-gray-500 mb-10 border-b border-white/10 pb-4">My Stack</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {skills.map(skill => (
                        <div key={skill} className="border border-white/5 bg-white/5 p-6 rounded-xl text-center hover:border-cyan-400 transition-all duration-300">
                            <span className="font-mono text-sm uppercase tracking-widest">{skill}</span>
                        </div>
                    ))}
                </div>
            </section>

            <Magnetic>
                <a
                    href="/Omkar_Shinde_Resume.pdf"
                    download="Omkar_Shinde_Resume.pdf"
                    className="inline-block bg-cyan-400 text-black px-8 py-4 rounded-full font-black uppercase tracking-tighter hover:scale-105 transition-transform duration-300 mb-20"
                >
                    Download Resume
                </a>
            </Magnetic>

            {/* Experience & Education */}
            <section className="grid md:grid-cols-2 gap-20 mb-32">
                {/* Experience */}
                <div>
                    <h3 className="text-xs uppercase tracking-[0.4em] text-gray-500 mb-10 border-b border-white/10 pb-4">Experience</h3>
                    {experience.map((exp, i) => (
                        <div key={i} className="mb-10">
                            <h4 className="text-2xl font-bold">{exp.company}</h4>
                            <p className="text-cyan-400 font-mono text-sm mb-2">{exp.role} // {exp.duration}</p>
                            <p className="text-gray-400">{exp.desc}</p>
                        </div>
                    ))}
                </div>
                {/* Education */}
                <div>
                    <h3 className="text-xs uppercase tracking-[0.4em] text-gray-500 mb-10 border-b border-white/10 pb-4">Education</h3>
                    <h4 className="text-2xl font-bold">B.Tech Computer Science & Engineering</h4>
                    <p className="text-cyan-400 font-mono text-sm mb-2">Sanjivani University, MH // 2024 - 2027</p>
                    <p className="text-gray-400 leading-relaxed">
                        Pursuing B.Tech at Kopargaon, specializing in Full Stack development and scalable web systems.
                    </p>
                </div>
            </section>

            {/* Certifications */}
            <section className="pb-20">
                <h3 className="text-xs uppercase tracking-[0.4em] text-gray-500 mb-10 border-b border-white/10 pb-4">Certifications</h3>
                <div className="flex flex-col gap-6">
                    {certifications.map((cert, i) => (
                        <div key={i} className="flex justify-between items-center group cursor-default">
                            <span className="text-xl md:text-2xl group-hover:text-cyan-400 transition-colors uppercase font-bold tracking-tighter">
                                {cert.title}
                            </span>
                            <span className="font-mono text-xs text-gray-500 uppercase tracking-widest">
                                {cert.issuer} ({cert.year})
                            </span>
                        </div>
                    ))}
                </div>
            </section>

            {/* Current Location Footer */}
            <footer className="border-t border-white/10 pt-10 text-right">
                <p className="text-xs text-gray-600 tracking-widest uppercase">
                    Currently based in Pune, Maharashtra, IN
                </p>
            </footer>
        </motion.div>
    );
}
