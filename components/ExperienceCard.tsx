
import React from 'react';

interface ExperienceCardProps {
  title: string;
  subtitle: string;
  type?: string;
  description: string[];
  tech?: string;
}

const ExperienceCard: React.FC<ExperienceCardProps> = ({ title, subtitle, type, description, tech }) => {
  return (
    <div className="group relative bg-slate-800/40 border border-slate-700/50 p-6 rounded-2xl hover:border-indigo-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/10">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
        <div>
          <h3 className="text-xl font-bold text-slate-100 group-hover:text-indigo-300 transition-colors">{title}</h3>
          <p className="text-indigo-400 font-medium">{subtitle}</p>
        </div>
        {type && (
          <span className="mt-2 md:mt-0 text-xs font-bold uppercase tracking-widest text-slate-500 bg-slate-900 px-3 py-1 rounded-full border border-slate-800">
            {type}
          </span>
        )}
      </div>
      
      {tech && (
        <div className="mb-4 text-xs mono text-emerald-400 font-medium">
          {tech}
        </div>
      )}

      <ul className="space-y-3">
        {description.map((item, idx) => (
          <li key={idx} className="flex items-start text-slate-400 text-sm leading-relaxed">
            <span className="mr-2 text-indigo-500 mt-1.5 shrink-0">
              <svg width="6" height="6" viewBox="0 0 6 6" fill="currentColor">
                <circle cx="3" cy="3" r="3" />
              </svg>
            </span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ExperienceCard;
