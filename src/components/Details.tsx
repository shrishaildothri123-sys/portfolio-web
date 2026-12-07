import React from 'react';
import { Github, Linkedin, ExternalLink, Award, BookOpen, Heart } from 'lucide-react';
import { PERSONAL_INFO, ACHIEVEMENTS, CERTIFICATIONS, AREAS_OF_INTEREST } from '../data/portfolioData';

const links = [
  { label: 'GitHub', url: PERSONAL_INFO.github, icon: Github, note: 'Code repositories and projects' },
  { label: 'LinkedIn', url: PERSONAL_INFO.linkedin, icon: Linkedin, note: 'Professional profile' },
  { label: 'Vercel', url: PERSONAL_INFO.vercel, icon: ExternalLink, note: 'Deployment profile' },
  { label: 'FitForge repository', url: PERSONAL_INFO.fitforge, icon: Github, note: 'Fitness tracker project' },
  { label: 'Live portfolio', url: PERSONAL_INFO.portfolio, icon: ExternalLink, note: 'This website' },
];

export const Details: React.FC = () => (
  <section id="highlights" className="py-24 relative">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      <div className="space-y-2">
        <div className="font-mono text-xs uppercase tracking-wider text-[#38bdf8]">05. More about me</div>
        <h2 className="text-3xl sm:text-4xl font-bold text-white">Achievements, Interests & Profiles</h2>
        <p className="text-[#bdc8d1] max-w-2xl">A quick overview of my technical development, interests and professional links.</p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="spotlight-card rounded-xl p-6 space-y-5">
          <h3 className="text-white text-lg font-semibold flex items-center gap-2"><Award className="w-5 h-5 text-[#38bdf8]"/> Achievements & Technical Development</h3>
          <ul className="space-y-3">{ACHIEVEMENTS.map((item) => <li key={item} className="text-sm text-[#bdc8d1] flex gap-3"><span className="text-[#38bdf8]">↗</span>{item}</li>)}</ul>
        </div>
        <div className="spotlight-card rounded-xl p-6 space-y-5">
          <h3 className="text-white text-lg font-semibold flex items-center gap-2"><BookOpen className="w-5 h-5 text-[#38bdf8]"/> Certifications & Courses</h3>
          <p className="text-sm text-[#bdc8d1]">No certification details were included in the supplied resume. Verified course names, issuing platforms and years can be added when available.</p>
          <div className="pt-4 border-t border-white/[0.08]">
            <h4 className="text-white text-sm font-semibold flex items-center gap-2 mb-3"><Heart className="w-4 h-4 text-[#38bdf8]"/> Areas of Interest</h4>
            <div className="flex flex-wrap gap-2">{AREAS_OF_INTEREST.map((item) => <span key={item} className="badge-chip px-2.5 py-1 rounded text-xs">{item}</span>)}</div>
          </div>
        </div>
      </div>
      <div className="space-y-5">
        <h3 className="text-white text-lg font-semibold">Professional Links</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {links.map(({label,url,icon:Icon,note}) => <a key={label} href={url} target="_blank" rel="noreferrer" className="spotlight-card rounded-xl p-4 flex items-center gap-3 hover:border-[#38bdf8]/40">
            <span className="w-10 h-10 rounded-lg bg-[#1e293b] flex items-center justify-center text-[#38bdf8]"><Icon className="w-5 h-5"/></span>
            <span className="min-w-0"><span className="block text-sm text-white font-semibold">{label}</span><span className="block text-xs text-[#87929a]">{note}</span></span>
            <ExternalLink className="w-4 h-4 text-[#87929a] ml-auto shrink-0"/>
          </a>)}
        </div>
      </div>
    </div>
  </section>
);
