import { PORTFOLIO_DATA } from '../data/portfolio';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, Github, Code, Palette, Settings, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';

export default function Projects() {
  const { projects } = PORTFOLIO_DATA;

  // Exact categories mapped from user request & screenshots
  const webDevProjects = projects.filter(p => p.category === "Web Development");
  const graphicDesignProjects = projects.filter(p => p.category === "Graphic Design");
  const mechatronicsProjects = projects.filter(p => p.category === "Mechatronics");

  const CategorySection = ({ title, description, icon: Icon, data }: { title: string, description: string, icon: any, data: typeof projects }) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const THRESHOLD = 4; // Threshold before hiding projects
    const isExpandable = data.length > THRESHOLD;
    const visibleData = isExpanded ? data : data.slice(0, THRESHOLD);

    return (
      <div className="mb-24 relative">
        
        {/* Category Header */}
        <div className="sticky top-20 z-40 bg-[#fafafa]/95 backdrop-blur-md pt-8 pb-6 mb-8 border-b border-slate-200">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 bg-[#eff6ff] text-[#0056b3] rounded-full flex items-center justify-center shrink-0">
               <Icon size={28} />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-slate-900 tracking-tight mb-2">
                {title}
              </h2>
              <p className="text-slate-600 font-medium max-w-2xl">{description}</p>
            </div>
          </div>
        </div>

        <motion.div layout className="grid md:grid-cols-2 gap-8">
          <AnimatePresence>
            {visibleData.map((project, index) => (
              <motion.div
                layout
                key={project.title + index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="bg-white border border-slate-200 rounded-3xl overflow-hidden flex flex-col hover:shadow-xl transition-all duration-300 group"
              >
                {project.imageUrl ? (
                  <div className="h-64 overflow-hidden relative border-b border-slate-100">
                    <img 
                      src={project.imageUrl} 
                      alt={project.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                ) : null}
                
                <div className="p-8 flex flex-col flex-1">
                  <h3 className="font-bold text-2xl text-slate-900 mb-3 group-hover:text-[#0056b3] transition-colors tracking-tight">
                    {project.title}
                  </h3>
                  
                  <p className="text-slate-600 leading-relaxed mb-8 flex-1 font-medium">
                    {project.description}
                  </p>
                  
                  <div className="mb-8 flex flex-wrap gap-2">
                    {project.technologies.map((tech, i) => (
                      <span key={i} className="px-3 py-1.5 bg-[#eff6ff] text-[#0056b3] rounded-full text-[11px] font-bold uppercase tracking-wider">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-6 pt-6 border-t border-slate-100 mt-auto">
                    {project.liveUrl && (
                      <a 
                        href={project.liveUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm font-bold tracking-wide text-slate-700 hover:text-[#0056b3] transition-colors"
                      >
                        <ExternalLink size={18} /> Live view
                      </a>
                    )}
                    {project.repoUrl && (
                      <a 
                        href={project.repoUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm font-bold tracking-wide text-slate-700 hover:text-[#0056b3] transition-colors"
                      >
                        <Github size={18} /> Source code
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {isExpandable && (
          <div className="mt-12 flex justify-center">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="bg-[#eff6ff] text-[#0056b3] hover:bg-[#dbeafe] px-8 py-3 rounded-full font-bold tracking-wide transition-colors flex items-center gap-2 shadow-sm"
            >
              {isExpanded ? (
                <>Show Less <ChevronUp size={20} /></>
              ) : (
                <>View All {data.length} Projects <ChevronDown size={20} /></>
              )}
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      {webDevProjects.length > 0 && <CategorySection 
          title="Software & Web" 
          description="Advanced web development, interactive user interfaces, and robust full-stack architectures."
          icon={Code} 
          data={webDevProjects} 
      />}
      
      {graphicDesignProjects.length > 0 && <CategorySection 
          title="Design" 
          description="Human-centric interfaces, compelling editorial layouts, and consistent visual branding systems."
          icon={Palette} 
          data={graphicDesignProjects} 
      />}
      
      {mechatronicsProjects.length > 0 && <CategorySection 
          title="Mechatronics" 
          description="Mechanical systems, robotics, and integrated control engineering prototypes."
          icon={Settings} 
          data={mechatronicsProjects} 
      />}
      
    </div>
  );
}
