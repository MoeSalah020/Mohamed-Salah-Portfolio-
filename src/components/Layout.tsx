import { NavLink, Outlet } from 'react-router-dom';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { Menu, X, Github, Linkedin, BriefcaseBusiness } from 'lucide-react';
import { useState } from 'react';

export default function Layout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { socials } = PORTFOLIO_DATA.personalInfo;
  
  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Experience', path: '/experience' },
    { name: 'Projects', path: '/projects' },
    { name: 'Education', path: '/education' },
    { name: 'Skills', path: '/skills' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-blue-200">
      <header className="sticky top-0 z-50 bg-[#fafafa]/90 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <NavLink to="/" className="font-serif text-xl md:text-2xl font-bold text-slate-900 tracking-tight whitespace-nowrap">
            Mohamed Salah <span className="text-blue-700">Portfolio</span>
          </NavLink>
          
          {/* Desktop Nav */}
          <nav className="hidden md:flex gap-8">
            {navItems.map((item) => (
              <NavLink 
                key={item.name} 
                to={item.path}
                className={({ isActive }) => 
                  `text-sm tracking-wide transition-all duration-300 uppercase font-bold relative group ${isActive ? 'text-blue-700' : 'text-slate-500 hover:text-slate-900'}`
                }
              >
                {item.name}
                <span className="absolute -bottom-2 left-0 w-full h-[2px] bg-blue-700 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
              </NavLink>
            ))}
          </nav>

          {/* Social Icons (Desktop) */}
          <div className="hidden md:flex items-center gap-4 text-slate-400">
            <a href={socials.github} target="_blank" rel="noreferrer" className="hover:text-blue-700 transition" aria-label="GitHub">
              <Github size={20} />
            </a>
            <a href={socials.linkedin} target="_blank" rel="noreferrer" className="hover:text-blue-700 transition" aria-label="LinkedIn">
              <Linkedin size={20} />
            </a>
            <a href={socials.mostaql} target="_blank" rel="noreferrer" className="hover:text-blue-700 transition" aria-label="Mostaql">
              <BriefcaseBusiness size={20} />
            </a>
          </div>

          {/* Mobile Nav Toggle */}
          <button 
            className="md:hidden p-2 text-slate-600 hover:text-blue-700 transition"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Nav Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-200 px-6 py-4 flex flex-col gap-4 shadow-lg absolute w-full left-0 top-20">
            {navItems.map((item) => (
              <NavLink 
                key={item.name} 
                to={item.path}
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) => 
                  `text-sm tracking-wide uppercase font-bold py-2 border-b border-slate-100 last:border-0 ${isActive ? 'text-blue-700' : 'text-slate-500'}`
                }
              >
                {item.name}
              </NavLink>
            ))}
            <div className="flex gap-4 pt-2">
              <a href={socials.github} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-blue-700">
                <Github size={20} />
              </a>
              <a href={socials.linkedin} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-blue-700">
                <Linkedin size={20} />
              </a>
              <a href={socials.mostaql} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-blue-700">
                <BriefcaseBusiness size={20} />
              </a>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1 w-full max-w-6xl mx-auto px-6 py-12 md:py-20 lg:py-24">
        <Outlet />
      </main>

      <footer className="border-t border-slate-200 mt-auto bg-white py-12">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} {PORTFOLIO_DATA.personalInfo.name}. All Rights Reserved.
          </p>
          <div className="flex gap-4 text-slate-400">
             <a href={socials.github} target="_blank" rel="noreferrer" className="hover:text-blue-700 transition" aria-label="GitHub">
              <Github size={20} />
            </a>
            <a href={socials.linkedin} target="_blank" rel="noreferrer" className="hover:text-blue-700 transition" aria-label="LinkedIn">
              <Linkedin size={20} />
            </a>
            <a href={socials.mostaql} target="_blank" rel="noreferrer" className="hover:text-blue-700 transition" aria-label="Mostaql">
              <BriefcaseBusiness size={20} />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
