import React from 'react';
import { ArrowRight, Mail, MapPin, GraduationCap, Github, Linkedin, ExternalLink } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface HeroProps { onOpenResume: () => void; }

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const scrollTo = (href: string) => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  return (
    <section id="hero" className="relative min-h-[92vh] pt-32 pb-20 flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-ambient-mesh pointer-events-none"/><div className="absolute inset-0 bg-tech-grid opacity-60 pointer-events-none"/>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-4xl space-y-7">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0f172a] border border-white/[0.08] font-mono text-xs text-[#dae2fd]"><span className="w-2 h-2 rounded-full bg-[#38bdf8]"/>{PERSONAL_INFO.status}</div>
          <div className="space-y-4">
            <div className="font-mono text-sm tracking-wider uppercase text-[#38bdf8] font-semibold">{PERSONAL_INFO.title}</div>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight">Hello, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#8ed5ff] to-[#38bdf8]">{PERSONAL_INFO.name}</span></h1>
            <p className="text-lg sm:text-xl text-[#bdc8d1] leading-relaxed max-w-3xl">{PERSONAL_INFO.tagline}</p>
            <p className="text-sm sm:text-base text-[#87929a] leading-relaxed max-w-3xl">{PERSONAL_INFO.bio}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button onClick={()=>scrollTo('#projects')} className="btn-primary-gradient px-6 py-3 rounded-lg text-sm font-semibold flex items-center gap-2">Explore Projects <ArrowRight className="w-4 h-4"/></button>
            <button onClick={()=>scrollTo('#contact')} className="btn-secondary-outline px-6 py-3 rounded-lg text-sm flex items-center gap-2"><Mail className="w-4 h-4 text-[#38bdf8]"/> Get in Touch</button>
            <button onClick={onOpenResume} className="px-4 py-3 text-xs font-mono text-[#bdc8d1] underline underline-offset-4">View Resume ↗</button>
          </div>
          <div className="flex flex-wrap gap-5 text-xs font-mono text-[#87929a]">
            <span className="flex items-center gap-2"><MapPin className="w-4 h-4 text-[#38bdf8]"/>{PERSONAL_INFO.location}</span>
            <span className="flex items-center gap-2"><GraduationCap className="w-4 h-4 text-[#38bdf8]"/>REVA University · {PERSONAL_INFO.studyPeriod}</span>
          </div>
          <div className="flex gap-3 pt-2">
            <a href={PERSONAL_INFO.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="btn-secondary-outline p-3 rounded-lg"><Github className="w-5 h-5"/></a>
            <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="btn-secondary-outline p-3 rounded-lg"><Linkedin className="w-5 h-5"/></a>
            <a href={PERSONAL_INFO.vercel} target="_blank" rel="noreferrer" aria-label="Vercel" className="btn-secondary-outline p-3 rounded-lg"><ExternalLink className="w-5 h-5"/></a>
          </div>
        </div>
      </div>
    </section>
  );
};
