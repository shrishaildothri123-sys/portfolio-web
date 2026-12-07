import React from 'react';
import { Github, Linkedin, ExternalLink, MapPin, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';

export const Contact: React.FC = () => (
  <section id="contact" className="py-24 relative">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="space-y-2 mb-12"><div className="font-mono text-xs uppercase tracking-wider text-[#38bdf8]">07. Contact & Connect</div><h2 className="text-3xl sm:text-4xl font-bold text-white">Get in Touch</h2><p className="text-[#bdc8d1] max-w-xl">Explore my work or connect with me through my professional profiles.</p></div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <SpotlightCard className="p-6 space-y-5"><h3 className="text-xl font-bold text-white">Profile & Location</h3><p className="flex items-center gap-3 text-sm text-[#bdc8d1]"><MapPin className="w-4 h-4 text-[#38bdf8]"/>{PERSONAL_INFO.location}</p><a href={\`mailto:\${PERSONAL_INFO.email}\`} className="flex items-center gap-3 text-sm text-[#bdc8d1] hover:text-[#38bdf8]"><Mail className="w-4 h-4 text-[#38bdf8]"/>{PERSONAL_INFO.email}</a></SpotlightCard>
        <SpotlightCard className="p-6 space-y-4"><h3 className="text-xl font-bold text-white">Professional Profiles</h3><a href={PERSONAL_INFO.github} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-sm text-[#bdc8d1] hover:text-[#38bdf8]"><Github className="w-5 h-5"/> GitHub</a><a href={PERSONAL_INFO.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-sm text-[#bdc8d1] hover:text-[#38bdf8]"><Linkedin className="w-5 h-5"/> LinkedIn</a><a href={PERSONAL_INFO.vercel} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-sm text-[#bdc8d1] hover:text-[#38bdf8]"><ExternalLink className="w-5 h-5"/> Vercel</a><a href={PERSONAL_INFO.fitforge} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-sm text-[#bdc8d1] hover:text-[#38bdf8]"><Github className="w-5 h-5"/> FitForge Repository</a></SpotlightCard>
      </div>
    </div>
  </section>
);
