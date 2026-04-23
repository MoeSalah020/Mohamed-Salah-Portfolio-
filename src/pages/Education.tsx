import { PORTFOLIO_DATA } from '../data/portfolio';
import { motion } from 'motion/react';
import { GraduationCap, Code, Award } from 'lucide-react';

export default function Education() {
  const { education, courses, voluntaryWork } = PORTFOLIO_DATA;

  return (
    <div className="max-w-5xl mx-auto space-y-24">
      {/* HEADER */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <h1 className="text-4xl lg:text-5xl font-serif font-bold text-slate-900 mb-4">Education & Background</h1>
        <div className="h-1 w-20 bg-blue-700 mx-auto"></div>
      </motion.div>

      {/* DEGREES */}
      <section>
        <div className="flex items-center gap-3 mb-8 border-b border-slate-200 pb-4">
          <GraduationCap className="text-blue-700 w-8 h-8" strokeWidth={1.5} />
          <h2 className="text-3xl font-serif font-bold text-slate-900">Academic Degrees</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {education.map((edu, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-8 border-l-4 border-l-blue-700 shadow-sm"
            >
              <div className="text-sm font-semibold tracking-widest text-slate-400 uppercase mb-2">{edu.period}</div>
              <h3 className="text-2xl font-serif font-bold text-slate-900 mb-2">{edu.degree}</h3>
              <p className="text-blue-700 font-medium">{edu.institution}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CONTINUOUS LEARNING / COURSES */}
      <section>
        <div className="flex items-center gap-3 mb-8 border-b border-slate-200 pb-4">
          <Code className="text-blue-700 w-8 h-8" strokeWidth={1.5} />
          <h2 className="text-3xl font-serif font-bold text-slate-900">Courses & Certifications</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course, index) => {
            const CardContent = (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="bg-white p-6 border border-slate-200 shadow-sm transition-all flex flex-col justify-between group h-full group-hover:border-blue-700 group-hover:shadow-md cursor-pointer"
              >
                <div>
                  <h3 className="font-semibold text-slate-800 leading-snug mb-2 group-hover:text-blue-700 transition-colors">{course.title}</h3>
                  <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">{course.issuer}</p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 text-xs text-slate-400 text-right font-serif italic">
                  {course.date}
                </div>
              </motion.div>
            );

            return course.certificateUrl ? (
              <a key={index} href={course.certificateUrl} target="_blank" rel="noopener noreferrer" className="block group">
                {CardContent}
              </a>
            ) : (
              <div key={index} className="block group">
                {CardContent}
              </div>
            );
          })}
        </div>
      </section>

      {/* VOLUNTARY WORK */}
      {voluntaryWork.length > 0 && (
        <section>
          <div className="flex items-center gap-3 mb-8 border-b border-slate-200 pb-4">
            <Award className="text-blue-700 w-8 h-8" strokeWidth={1.5} />
            <h2 className="text-3xl font-serif font-bold text-slate-900">Voluntary Work</h2>
          </div>
          <div className="p-8 bg-blue-50/50 border border-blue-100 rounded-sm">
            {voluntaryWork.map((vol, index) => (
              <div key={index}>
                <h3 className="text-xl font-serif font-bold text-slate-900">{vol.role}</h3>
                <p className="text-blue-700">{vol.company}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
