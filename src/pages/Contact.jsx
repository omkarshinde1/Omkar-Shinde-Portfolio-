import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import emailjs from '@emailjs/browser';
import Magnetic from '../components/Magnetic';

export default function Contact() {
  const form = useRef();
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState("");

  const sendEmail = (e) => {
    e.preventDefault();
    setIsSending(true);

    // Replace with your actual EmailJS credentials
    emailjs.sendForm(
      'service_vdvtu6g', 
      'template_kmt7izp', 
      form.current, 
      'BgQa_yTIiuwjDBu4S'
    )
    .then(() => {
      setStatus("Message Sent Successfully! 🚀");
      setIsSending(false);
      form.current.reset();
      setTimeout(() => setStatus(""), 5000);
    }, (error) => {
      setStatus("Failed to send. Please try again. ❌");
      setIsSending(false);
    });
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen text-white p-6 md:p-10"
    >
      <nav className="mb-20">
        <Magnetic><Link to="/" className="uppercase font-bold tracking-tighter hover:text-cyan-400 transition-colors">← Back</Link></Magnetic>
      </nav>

      <div className="grid md:grid-cols-2 gap-20">
        {/* Left Side: Text */}
        <div>
          <h2 className="text-[10vw] font-bold uppercase tracking-tighter leading-none mb-10">
            Let's <br /> <span className="text-cyan-400">Talk</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-sm mb-10">
            Have a project in mind? Reach out and let's build something extraordinary together.
          </p>
          <div className="flex flex-col gap-4 font-mono text-sm uppercase tracking-widest text-cyan-400">
            <span>omkarshinde7678@gmail.com</span>
            <span>Pune, Maharashtra, IN</span>
          </div>
        </div>

        {/* Right Side: Form */}
        <form ref={form} onSubmit={sendEmail} className="flex flex-col gap-8 bg-white/5 p-8 rounded-3xl border border-white/10 backdrop-blur-md">
          <div className="flex flex-col gap-2">
            <label className="text-[10px] uppercase tracking-[0.3em] text-gray-500 ml-1">Name</label>
            <input type="text" name="user_name" required className="bg-transparent border-b border-white/20 py-3 outline-none focus:border-cyan-400 transition-colors" />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-[10px] uppercase tracking-[0.3em] text-gray-500 ml-1">Email</label>
            <input type="email" name="user_email" required className="bg-transparent border-b border-white/20 py-3 outline-none focus:border-cyan-400 transition-colors" />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-[10px] uppercase tracking-[0.3em] text-gray-500 ml-1">Message</label>
            <textarea name="message" rows="4" required className="bg-transparent border-b border-white/20 py-3 outline-none focus:border-cyan-400 transition-colors resize-none" />
          </div>

          <Magnetic>
            <button 
              type="submit" 
              disabled={isSending}
              className="bg-white text-black w-full py-5 rounded-full font-black uppercase tracking-widest hover:bg-cyan-400 transition-all duration-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSending ? "Sending..." : "Send Message"}
            </button>
          </Magnetic>

          {status && <p className="text-center text-xs uppercase tracking-widest font-bold text-cyan-400 mt-4">{status}</p>}
        </form>
      </div>
    </motion.div>
  );
}