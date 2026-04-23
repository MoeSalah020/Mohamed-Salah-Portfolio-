import { PORTFOLIO_DATA } from '../data/portfolio';
import { motion } from 'motion/react';

export default function Experience() {
  const { experience } = PORTFOLIO_DATA;

  return (
    <div className="max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-16 text-center"
      >
        <h1 className="text-4xl lg:text-5xl font-serif font-bold text-slate-900 mb-4">Professional Experience</h1>
        <div className="h-1 w-20 bg-blue-700 mx-auto"></div>
      </motion.div>

      <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:h-full before:w-px before:bg-slate-200">
        {experience.map((exp, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: index * 0.1 }}
            className="relative flex items-start gap-8"
          >
            {/* Timeline Dot */}
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-white border-2 border-blue-700 text-blue-700 shrink-0 relative z-10 mx-auto shadow-sm">
              <span className="w-2.5 h-2.5 bg-blue-700 rounded-full"></span>
            </div>
            
            {/* Content */}
            <div className="flex-1 bg-white p-8 rounded-sm shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 gap-2">
                <div>
                  <h3 className="font-serif font-bold text-2xl text-slate-900">{exp.role}</h3>
                  <div className="text-blue-700 font-medium tracking-wide text-sm uppercase mt-1">{exp.company}</div>
                </div>
                <div className="text-sm font-medium text-slate-500 bg-slate-50 px-3 py-1 border border-slate-100 w-fit shrink-0">
                  {exp.period}
                </div>
              </div>
              <ul className="space-y-3 text-slate-600 leading-relaxed">
                {exp.description.map((desc, i) => (
                  <li key={i} className="flex relative pl-5">
                    <span className="absolute left-0 top-2.5 w-1.5 h-1.5 bg-slate-300 rounded-full"></span>
                    {desc}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
