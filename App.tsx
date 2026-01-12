
import React from 'react';
import Header from './components/Header';
import ExperienceCard from './components/ExperienceCard';
import { GithubIcon, LinkedinIcon, MailIcon, CodeIcon, TerminalIcon, ExternalLinkIcon } from './components/Icons';
import { personalInfo, education, skills, openSource, experience, projects, achievements } from './data';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 overflow-x-hidden">
      <Header />

      {/* Hero Section */}
      <section id="about" className="pt-32 pb-20 px-6">
        <div className="container mx-auto">
          <div className="max-w-4xl">
            <div className="inline-block px-4 py-1.5 mb-6 text-sm font-bold tracking-widest text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 rounded-full">
              AVAILABLE FOR INTERNSHIPS
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight">
              I'm <span className="gradient-text">{personalInfo.name}</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-400 mb-8 max-w-2xl leading-relaxed">
              An AI/ML Engineer focused on building intelligent systems and contributing to the global open-source ecosystem.
            </p>
            
            <div className="flex flex-wrap gap-4 mb-12">
              <a href={personalInfo.github} target="_blank" className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-100 px-6 py-3 rounded-xl transition-all border border-slate-700">
                <GithubIcon className="w-5 h-5" /> GitHub
              </a>
              <a href={personalInfo.linkedin} target="_blank" className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 rounded-xl transition-all shadow-lg shadow-indigo-600/20">
                <LinkedinIcon className="w-5 h-5" /> LinkedIn
              </a>
              <a href={`mailto:${personalInfo.email}`} className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-100 px-6 py-3 rounded-xl transition-all border border-slate-700">
                <MailIcon className="w-5 h-5" /> Contact
              </a>
            </div>

            <div className="grid md:grid-cols-2 gap-8 items-center bg-slate-900/50 p-8 rounded-3xl border border-slate-800">
              <div>
                <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-4">Education</h2>
                <h3 className="text-xl font-bold text-slate-100 mb-1">{education.school}</h3>
                <p className="text-indigo-400 font-medium mb-1">{education.degree}</p>
                <div className="flex items-center gap-4 text-slate-500 text-sm">
                  <span>CGPA: <span className="text-slate-200 font-mono">{education.cgpa}</span></span>
                  <span>Expected: <span className="text-slate-200">{education.expectedGraduation}</span></span>
                </div>
              </div>
              <div className="text-right hidden md:block opacity-20">
                <CodeIcon className="w-24 h-24 ml-auto" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-6 bg-slate-900/20">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold mb-12 flex items-center gap-3">
            <span className="text-indigo-500">01.</span> Technical Arsenal
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((category) => (
              <div key={category.title} className="p-6 bg-slate-900/50 rounded-2xl border border-slate-800">
                <h3 className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-6">{category.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span key={skill} className="px-3 py-1 bg-indigo-500/5 text-indigo-300 border border-indigo-500/20 rounded-lg text-xs font-medium">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Source Section */}
      <section id="open-source" className="py-20 px-6 relative overflow-hidden">
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-indigo-600/10 blur-[120px] rounded-full -z-10"></div>
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <h2 className="text-3xl font-bold mb-4 flex items-center gap-3">
                <span className="text-indigo-500">02.</span> Open Source Core
              </h2>
              <p className="text-slate-400 max-w-xl">
                My strongest asset is contributing to the software ecosystem that powers the modern AI stack.
              </p>
            </div>
            <div className="flex gap-3">
              {openSource.libraries.map(lib => (
                <div key={lib} className="px-4 py-2 bg-slate-800 rounded-lg border border-slate-700 text-xs font-mono text-slate-300">
                  {lib}
                </div>
              ))}
            </div>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {openSource.description.map((desc, idx) => (
                <div key={idx} className="p-6 bg-slate-900/80 border border-slate-800 rounded-2xl flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center shrink-0">
                    <TerminalIcon className="w-5 h-5 text-indigo-400" />
                  </div>
                  <p className="text-slate-300 leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
            
            <div className="bg-gradient-to-br from-indigo-900/40 to-slate-900/40 p-8 rounded-3xl border border-indigo-500/20 backdrop-blur-sm">
              <h3 className="text-lg font-bold text-slate-100 mb-4">Independent Projects</h3>
              <ul className="space-y-4">
                {openSource.projects.map(proj => (
                  <li key={proj} className="flex items-center justify-between group">
                    <span className="text-slate-300 font-mono">{proj}</span>
                    <a href={personalInfo.github} target="_blank" className="text-slate-500 group-hover:text-indigo-400 transition-colors">
                      <GithubIcon className="w-4 h-4" />
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-8 pt-8 border-t border-slate-800">
                <p className="text-xs text-slate-500 italic uppercase tracking-tighter">
                  Contributor to 4+ major Python ML libraries
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold mb-12 flex items-center gap-3">
            <span className="text-indigo-500">03.</span> Professional Journey
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {experience.map((exp, idx) => (
              <ExperienceCard 
                key={idx}
                title={exp.role}
                subtitle={exp.company}
                type={exp.type}
                description={exp.description}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6 bg-slate-900/20">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold mb-12 flex items-center gap-3">
            <span className="text-indigo-500">04.</span> Featured Projects
          </h2>
          <div className="grid lg:grid-cols-3 gap-8">
            {projects.map((project, idx) => (
              <ExperienceCard 
                key={idx}
                title={project.title}
                subtitle=""
                tech={project.tech}
                description={project.description}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section id="achievements" className="py-20 px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold mb-12 flex items-center gap-3">
            <span className="text-indigo-500">05.</span> Achievements & Certs
          </h2>
          <div className="grid md:grid-cols-2 gap-12">
            {achievements.map((ach, idx) => (
              <div key={idx} className="space-y-6">
                <h3 className="text-xl font-bold text-indigo-400 border-b border-slate-800 pb-2 inline-block">
                  {ach.category}
                </h3>
                <ul className="space-y-4">
                  {ach.items.map((item, i) => (
                    <li key={i} className="text-slate-300 text-sm flex gap-3">
                      <span className="text-emerald-500">✓</span> {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-900">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h2 className="text-2xl font-bold gradient-text tracking-tighter mb-2">ELAMARAN.B</h2>
              <p className="text-slate-500 text-sm">Building the future of AI, one commit at a time.</p>
            </div>
            <div className="flex gap-6">
              <a href={personalInfo.github} target="_blank" className="text-slate-400 hover:text-indigo-400 transition-colors">
                <GithubIcon className="w-6 h-6" />
              </a>
              <a href={personalInfo.linkedin} target="_blank" className="text-slate-400 hover:text-indigo-400 transition-colors">
                <LinkedinIcon className="w-6 h-6" />
              </a>
              <a href={`mailto:${personalInfo.email}`} className="text-slate-400 hover:text-indigo-400 transition-colors">
                <MailIcon className="w-6 h-6" />
              </a>
            </div>
          </div>
          <div className="mt-12 text-center text-slate-600 text-xs">
            &copy; {new Date().getFullYear()} Elamaran B. Designed for impact.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
