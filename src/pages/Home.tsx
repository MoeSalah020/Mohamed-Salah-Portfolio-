import { PORTFOLIO_DATA } from '../data/portfolio';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Settings, PenTool, Github, Linkedin, BriefcaseBusiness } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  const { personalInfo } = PORTFOLIO_DATA;
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 150]);
  const y2 = useTransform(scrollY, [0, 500], [0, -100]);
  const rotate1 = useTransform(scrollY, [0, 500], [0, 90]);

  // Framer Motion Variants for elegant stagger effect
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  const titleVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        type: "spring",
        stiffness: 150,
        damping: 10,
        bounce: 0.6
      } 
    }
  };

  return (
    <div className="relative">

      {/* Abstract Animated Watermarks for Themes: Gear (Mechatronics) & Pen (Design) */}
      <motion.div 
        style={{ y: y1, rotate: rotate1 }} 
        className="absolute -right-20 -top-10 opacity-[0.03] pointer-events-none z-0 text-blue-900"
      >
        <Settings size={400} strokeWidth={0.5} />
      </motion.div>
      <motion.div 
        style={{ y: y2 }} 
        className="absolute -left-20 top-40 opacity-[0.03] pointer-events-none z-0 text-slate-800"
      >
        <PenTool size={300} strokeWidth={0.5} />
      </motion.div>

      <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24 relative z-10">
        <motion.div 
          className="flex-1 space-y-8 text-center lg:text-left order-2 lg:order-1"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          <motion.span variants={itemVariants} className="text-blue-700 uppercase tracking-widest text-sm font-semibold mb-4 block">
            Portfolio & Resume
          </motion.span>
          
          <motion.div variants={titleVariants} className="overflow-hidden">
            <h1 className="text-5xl lg:text-7xl font-serif font-bold text-slate-900 leading-[1.1] mb-6">
              Hello, I'm <br />
              <span className="italic text-blue-700 tracking-tight">{personalInfo.name.split(' ')[0]} {personalInfo.name.split(' ')[1]}</span>
            </h1>
          </motion.div>
          
          <motion.h2 variants={itemVariants} className="text-xl lg:text-2xl text-slate-600 font-light mb-8 max-w-2xl leading-relaxed">
            {personalInfo.title} based in {personalInfo.location}. <strong className="font-semibold text-slate-800">Bridging engineering logic with creative visual communication.</strong>
          </motion.h2>
          
          <motion.div variants={itemVariants} className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-8">
            <Link to="/experience" className="bg-blue-700 hover:bg-blue-800 text-white px-8 py-4 rounded-sm font-bold tracking-wide transition-colors flex items-center gap-2 shadow-lg shadow-blue-700/20">
              View Experience <ArrowRight size={18} />
            </Link>
            <Link to="/contact" className="bg-white hover:bg-slate-50 text-slate-900 border border-slate-300 px-8 py-4 rounded-sm font-bold tracking-wide transition-colors">
              Get in Touch
            </Link>
          </motion.div>

          <motion.div variants={itemVariants} className="flex items-center justify-center lg:justify-start gap-6 pt-6 border-t border-slate-200">
            <span className="text-sm font-bold uppercase tracking-widest text-slate-400">Connect:</span>
            <div className="flex gap-4">
              <a href={personalInfo.socials.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-slate-500 hover:text-blue-700 font-medium transition-colors">
                 <Github size={20} /> <span className="hidden sm:inline">GitHub</span>
              </a>
              <a href={personalInfo.socials.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-slate-500 hover:text-blue-700 font-medium transition-colors">
                 <Linkedin size={20} /> <span className="hidden sm:inline">LinkedIn</span>
              </a>
              <a href={personalInfo.socials.mostaql} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-slate-500 hover:text-blue-700 font-medium transition-colors">
                 <BriefcaseBusiness size={20} /> <span className="hidden sm:inline">Mostaql</span>
              </a>
            </div>
          </motion.div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="shrink-0 order-1 lg:order-2"
        >
          <div className="relative">
            {/* Elegant backdrop frame */}
            <div className="absolute inset-0 border-2 border-blue-700 -translate-x-4 translate-y-4 rounded-sm"></div>
            <div className="absolute inset-0 bg-slate-100 translate-x-4 -translate-y-4 rounded-sm z-0"></div>
            <img 
              src="/Me.webp" 
              alt={personalInfo.name} 
              className="w-64 h-64 lg:w-96 lg:h-96 object-cover rounded-sm relative z-10 shadow-xl grayscale hover:grayscale-0 transition-all duration-700"
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
