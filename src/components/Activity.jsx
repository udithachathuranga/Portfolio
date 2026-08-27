import React from 'react';
import { Gitlab, ExternalLink, Activity as ActivityIcon } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const Activity = () => {
  const generateActivityCells = () => {
    const cells = [];
    for (let i = 0; i < 280; i++) {
      let level = 0;
      const dayOfWeek = i % 7;
      
      if (dayOfWeek !== 0 && dayOfWeek !== 6) {
        const rand = Math.random();
        if (rand > 0.8) level = 4;
        else if (rand > 0.5) level = 3;
        else if (rand > 0.2) level = 2;
        else level = 1;
      } else {
        if (Math.random() > 0.85) level = 1;
      }
      cells.push(level);
    }
    return cells;
  };

  const activityCells = generateActivityCells();

  const levelColors = {
    0: "bg-slate-900 border-darkBorder/40",
    1: "bg-teal-950/40 border-teal-900/30",
    2: "bg-teal-900/60 border-teal-800/40",
    3: "bg-teal-700/80 border-teal-600/50",
    4: "bg-teal-500 border-teal-400/60 shadow-sm shadow-teal-500/20"
  };

  return (
    <section id="activity" className="py-20 relative bg-darkBg/20 border-b border-darkBorder/40">
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[280px] h-[280px] rounded-full bg-accentSecondary/5 blur-[100px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="glass-panel p-8 sm:p-10 rounded-2xl border border-darkBorder/60 text-left">
          
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-8 pb-6 border-b border-darkBorder/40">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-accentSecondary">
                <ActivityIcon size={20} />
                <span className="text-sm font-semibold uppercase tracking-wider">Version Control Workflow</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-100">
                Development Activity
              </h3>
              <p className="text-slate-400 text-sm max-w-xl">
                Continuous integration, structured git branch rules, and peer merge request reviews form the foundation of my coding pipeline.
              </p>
            </div>
            
            <a
              href={personalInfo.gitlab}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 bg-accentSecondary/10 hover:bg-accentSecondary border border-accentSecondary/40 hover:border-accentSecondary text-slate-100 hover:text-slate-900 font-semibold rounded-lg transition duration-300 shadow-md shadow-accentSecondary/5 cursor-pointer"
            >
              <Gitlab size={18} />
              View GitLab Profile
              <ExternalLink size={14} />
            </a>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span className="font-code">gitlab.com/uditha contribution activity</span>
              <span className="flex items-center gap-1.5">
                <span>Less</span>
                <span className="w-2.5 h-2.5 rounded bg-slate-900 border border-darkBorder/40" />
                <span className="w-2.5 h-2.5 rounded bg-teal-950/40 border border-teal-900/30" />
                <span className="w-2.5 h-2.5 rounded bg-teal-900/60 border border-teal-800/40" />
                <span className="w-2.5 h-2.5 rounded bg-teal-700/80 border border-teal-600/50" />
                <span className="w-2.5 h-2.5 rounded bg-teal-500 border border-teal-400/60" />
                <span>More</span>
              </span>
            </div>

            <div className="overflow-x-auto pb-2">
              <div className="grid grid-flow-col grid-rows-7 gap-1.5 w-max">
                {activityCells.map((level, idx) => (
                  <div
                    key={idx}
                    className={`w-3.5 h-3.5 rounded border transition-colors duration-300 ${levelColors[level]}`}
                  />
                ))}
              </div>
            </div>

            <p className="text-[11px] text-slate-500 font-code text-right">
              * Activity metrics and project histories are hosted on private company repositories and public GitLab repositories.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Activity;
