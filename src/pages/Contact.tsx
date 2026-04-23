import { PORTFOLIO_DATA } from '../data/portfolio';
import { motion } from 'motion/react';
import { Mail, MapPin, Send, Github, BriefcaseBusiness, Link as LinkIcon } from 'lucide-react';
import { useState } from 'react';

export default function Contact() {
  const { personalInfo } = PORTFOLIO_DATA;
  const [status, setStatus] = useState<null | 'sent'>('null');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sent');
    setTimeout(() => setStatus('null'), 5000);
  };

  return (
    <div className="max-w-6xl mx-auto flex flex-col lg:flex-row bg-white rounded-[2rem] shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
      
      {/* Left Column - Form */}
      <div className="p-8 md:p-14 lg:p-16 flex-1 order-2 lg:order-1">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4 tracking-tight">Initiate Sequence</h1>
          <p className="text-slate-600 mb-12 text-lg font-medium">Ready to collaborate? Transmit your message below.</p>
        </motion.div>

        <motion.form 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-6" 
          onSubmit={handleSubmit}
        >
          <div>
            <label htmlFor="name" className="block text-[11px] font-extrabold text-slate-700 uppercase tracking-widest mb-2">Name</label>
            <input 
              type="text" 
              id="name" 
              required
              className="w-full border border-slate-200 rounded-xl px-5 py-4 bg-[#fafafa] text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-[#0056b3] focus:ring-1 focus:ring-[#0056b3] transition-all font-medium"
              placeholder="Your Name"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-[11px] font-extrabold text-slate-700 uppercase tracking-widest mb-2">Email</label>
            <input 
              type="email" 
              id="email" 
              required
              className="w-full border border-slate-200 rounded-xl px-5 py-4 bg-[#fafafa] text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-[#0056b3] focus:ring-1 focus:ring-[#0056b3] transition-all font-medium"
              placeholder="name@example.com"
            />
          </div>
          <div>
            <label htmlFor="subject" className="block text-[11px] font-extrabold text-slate-700 uppercase tracking-widest mb-2">Subject</label>
            <input 
              type="text" 
              id="subject" 
              required
              className="w-full border border-slate-200 rounded-xl px-5 py-4 bg-[#fafafa] text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-[#0056b3] focus:ring-1 focus:ring-[#0056b3] transition-all font-medium"
              placeholder="Your Subject"
            />
          </div>
          <div>
            <label htmlFor="message" className="block text-[11px] font-extrabold text-slate-700 uppercase tracking-widest mb-2">Message</label>
            <textarea 
              id="message" 
              required
              rows={4}
              className="w-full border border-slate-200 rounded-xl px-5 py-4 bg-[#fafafa] text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-[#0056b3] focus:ring-1 focus:ring-[#0056b3] transition-all font-medium resize-none"
              placeholder="Describe your objective..."
            ></textarea>
          </div>
          <button 
            type="submit" 
            className="w-full bg-[#0056b3] hover:bg-blue-800 text-white font-bold py-4 px-8 flex items-center justify-center gap-3 transition-colors disabled:opacity-70 disabled:cursor-not-allowed rounded-xl"
            disabled={status === 'sent'}
          >
            {status === 'sent' ? 'Transmission Sent!' : 'Send Transmission'} <Send size={18} />
          </button>
        </motion.form>
      </div>

      {/* Right Column - Info */}
      <div className="bg-[#eff6ff] p-8 md:p-14 lg:p-16 lg:w-[420px] flex flex-col relative order-1 lg:order-2 border-b lg:border-b-0 lg:border-l border-blue-100">
        <motion.div
           initial={{ opacity: 0, x: 20 }}
           animate={{ opacity: 1, x: 0 }}
           transition={{ duration: 0.6 }}
        >
          <h3 className="text-2xl font-bold text-slate-900 mb-8 tracking-tight">Direct Channels</h3>
          
          <div className="space-y-6 mb-12">
            <a href={`mailto:${personalInfo.email}`} className="flex items-center gap-4 group">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#0056b3] shadow-sm group-hover:scale-110 transition-transform">
                <Mail size={20}/>
              </div>
              <span className="text-slate-800 font-semibold">{personalInfo.email}</span>
            </a>
            <div className="flex items-center gap-4 group cursor-default">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#0056b3] shadow-sm">
                <MapPin size={20}/>
              </div>
              <span className="text-slate-800 font-semibold">{personalInfo.location}</span>
            </div>
          </div>

          <h3 className="text-xl font-bold text-slate-900 mb-6 tracking-tight">Networks</h3>
          <div className="flex gap-4">
            <a href={personalInfo.socials.linkedin} target="_blank" rel="noreferrer" className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-slate-400 hover:text-[#0056b3] shadow-sm hover:scale-110 transition-all" aria-label="LinkedIn">
              <LinkIcon size={20} />
            </a>
            <a href={personalInfo.socials.github} target="_blank" rel="noreferrer" className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-slate-400 hover:text-[#0056b3] shadow-sm hover:scale-110 transition-all" aria-label="GitHub">
              <Github size={20} />
            </a>
            <a href={personalInfo.socials.mostaql} target="_blank" rel="noreferrer" className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-slate-400 hover:text-[#0056b3] shadow-sm hover:scale-110 transition-all" aria-label="Mostaql">
              <BriefcaseBusiness size={20} />
            </a>
          </div>
        </motion.div>

        {/* Visual Element at bottom right */}
        <motion.div 
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.6, delay: 0.4 }}
           className="mt-12 lg:mt-auto pt-6"
        >
          <img 
            src="https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=800&auto=format&fit=crop" 
            alt="Workspace" 
            className="w-full h-48 object-cover rounded-2xl shadow-lg border-2 border-white/50 grayscale hover:grayscale-0 transition-all duration-700" 
          />
        </motion.div>
      </div>

    </div>
  );
}
