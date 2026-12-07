import React from 'react';
import { GraduationCap, Layers, Cpu, Zap, Compass, CheckCircle2 } from 'lucide-react';
import { SpotlightCard } from './SpotlightCard';
import { PERSONAL_INFO, PHILOSOPHY } from '../data/portfolioData';

export const About: React.FC = () => {
  const highlights = [
    'Practical knowledge of Python, JavaScript, SQL and web technologies.',
    'Experience developing personal projects and exploring real-world software applications.',
    'Interested in software development, full-stack development, machine learning and data science.',
    'Passionate about continuous learning and building innovative technology solutions.'
  ];
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-2 mb-12">
          <div className="font-mono text-xs tracking-wider uppercase text-[#38bdf8] font-semibold">01. Profile & Foundations</div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">About Me</h2>
          <p className="text-[#bdc8d1] text-base max-w-2xl">{PERSONAL_INFO.bio}</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7">
            <SpotlightCard className="p-6 sm:p-8 h-full space-y-6">
              <div className="flex items-center gap-3 pb-5 border-b border-white/[0.08]">
                <div className="w-10 h-10 rounded-lg bg-[#1e293b] flex items-center justify-center text-[#38bdf8]"><GraduationCap className="w-5 h-5"/></div>
                <div><h3 className="text-lg font-semibold text-white">Education</h3><p className="font-mono text-xs text-[#38bdf8]">{PERSONAL_INFO.institution}, Bengaluru</p></div>
              </div>
              <h4 className="text-white font-semibold">{PERSONAL_INFO.degree}</h4>
              <div className="text-sm text-[#bdc8d1]">{PERSONAL_INFO.studyPeriod}</div>
              <div className="space-y-3"><h4 className="font-mono text-xs uppercase tracking-wider text-white">Professional Summary</h4>{highlights.map((item)=><p key={item} className="flex gap-2 text-sm text-[#bdc8d1]"><CheckCircle2 className="w-4 h-4 text-[#38bdf8] shrink-0"/>{item}</p>)}</div>
              <p className="text-xs text-[#87929a] border-t border-white/[0.06] pt-4">Current CGPA: not provided in the resume.</p>
            </SpotlightCard>
          </div>
          <div className="lg:col-span-5 flex flex-col gap-4">
            <h3 className="text-sm font-mono uppercase tracking-wider text-[#38bdf8] font-semibold flex items-center gap-2"><Compass className="w-4 h-4"/> Personal Approach</h3>
            {PHILOSOPHY.map((item)=><SpotlightCard key={item.title} className="p-5 flex-1"><div className="flex gap-3"><div className="w-9 h-9 rounded-lg bg-[#1e293b] flex items-center justify-center text-[#38bdf8]">{item.icon==='Layers'?<Layers className="w-4 h-4"/>:item.icon==='Cpu'?<Cpu className="w-4 h-4"/>:<Zap className="w-4 h-4"/>}</div><div><h4 className="text-sm font-semibold text-white">{item.title}</h4><p className="text-xs text-[#bdc8d1] mt-1">{item.summary}</p></div></div></SpotlightCard>)}
          </div>
        </div>
      </div>
    </section>
  );
};
