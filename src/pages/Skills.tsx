import { PORTFOLIO_DATA } from '../data/portfolio';
import { motion } from 'motion/react';
import { Settings, Globe, Palette } from 'lucide-react';

export default function Skills() {
  const { skills } = PORTFOLIO_DATA;

  return (
    <div className="max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-12"
      >
        <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4 tracking-tight">Areas of Expertise</h1>
        <p className="text-lg text-slate-500 max-w-2xl">Specialized domains combining engineering precision with creative execution.</p>
      </motion.div>

      {/* Bento Grid layout matching the provided Image 3 reference */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-20">
        
        {/* Large Card: Mechatronics */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="xl:col-span-2 bg-[#eff6ff] rounded-[2rem] p-10 lg:p-14 relative overflow-hidden border border-blue-100"
        >
          {/* Decorative background element */}
          <div className="absolute -top-32 -right-32 w-96 h-96 bg-blue-200/50 rounded-full blur-3xl pointer-events-none"></div>
          
          <div className="w-16 h-16 bg-[#0056b3] text-white rounded-full flex items-center justify-center mb-8 shadow-md relative z-10">
            <Settings size={32} />
          </div>
          
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6 relative z-10 tracking-tight">
            Mechatronics Engineering
          </h2>
          
          <p className="text-slate-600 text-lg leading-relaxed max-w-2xl mb-12 relative z-10 font-medium">
            Designing intelligent systems integrating mechanics, electronics, and software. From robotic arms to automated control systems, focusing on precision and reliability.
          </p>
          
          <div className="flex flex-wrap gap-3 relative z-10">
            {['Robotics', 'Control Systems', 'Sensors', 'PLC', 'SolidWorks', 'Proteus'].map((tag, idx) => (
              <span key={idx} className="px-5 py-2 bg-blue-100/70 text-[#0056b3] rounded-full text-sm font-bold tracking-wide">
                {tag}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Right Stacked Cards */}
        <div className="flex flex-col gap-6">
          
          {/* Software & Web Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white rounded-[2rem] p-8 border border-slate-200 flex-1 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden"
          >
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-slate-50 rounded-full pointer-events-none"></div>
            <div className="w-12 h-12 bg-[#eff6ff] text-[#0056b3] rounded-full flex items-center justify-center mb-6 relative z-10">
              <Globe size={24} />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-3 relative z-10 tracking-tight">Software & Web</h3>
            <p className="text-slate-600 mb-8 relative z-10 font-medium">
              Advanced development and robust architecture tailored for performance.
            </p>
            <div className="flex flex-wrap gap-2 mt-auto relative z-10">
              {['React', 'Node.js', 'WordPress', 'TypeScript'].map((tag, idx) => (
                <span key={idx} className="px-4 py-1.5 bg-[#eff6ff] text-[#0056b3] rounded-full text-xs font-bold uppercase tracking-wider">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Graphic Design Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-white rounded-[2rem] p-8 border border-slate-200 flex-1 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden"
          >
             <div className="absolute -top-10 -right-10 w-40 h-40 bg-slate-50 rounded-full pointer-events-none"></div>
            <div className="w-12 h-12 bg-[#eff6ff] text-[#0056b3] rounded-full flex items-center justify-center mb-6 relative z-10">
              <Palette size={24} />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-3 relative z-10 tracking-tight">Graphic Design</h3>
            <p className="text-slate-600 mb-8 relative z-10 font-medium">
              Creating compelling visual identities and intuitive interfaces that communicate effectively.
            </p>
            <div className="flex flex-wrap gap-2 mt-auto relative z-10">
              {['UI/UX', 'Figma', 'Branding', 'Video Editing'].map((tag, idx) => (
                <span key={idx} className="px-4 py-1.5 bg-[#eff6ff] text-[#0056b3] rounded-full text-xs font-bold uppercase tracking-wider">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
      
      {/* Other Skills List */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-white border border-slate-200 rounded-[2rem] p-10 shadow-sm"
      >
        <h3 className="text-2xl font-bold text-slate-900 mb-8 tracking-tight">Soft Skills & Organizations</h3>
        <div className="flex flex-wrap gap-3">
          {skills.soft.map((skill, index) => (
            <span 
              key={index} 
              className="px-5 py-2.5 bg-slate-50 text-slate-700 border border-slate-200 rounded-full text-sm font-bold hover:bg-[#eff6ff] hover:text-[#0056b3] hover:border-[#eff6ff] transition-colors"
            >
              {skill}
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
