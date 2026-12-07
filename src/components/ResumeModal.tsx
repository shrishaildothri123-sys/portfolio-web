import React from 'react';
import { X, Printer, FileText, GraduationCap, Github, Linkedin, ExternalLink } from 'lucide-react';
import { PERSONAL_INFO, PROJECTS, SKILLS, ACHIEVEMENTS, AREAS_OF_INTEREST } from '../data/portfolioData';

interface ResumeModalProps { isOpen: boolean; onClose: () => void; }

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <button className="fixed inset-0 bg-black/85 backdrop-blur-md" onClick={onClose} aria-label="Close resume"/>
      <div className="relative w-full max-w-4xl rounded-xl bg-[#0f172a] border border-white/[0.14] shadow-2xl overflow-hidden z-10 my-6 flex flex-col max-h-[92vh]">
        <div className="px-5 py-3.5 bg-[#070a10] border-b border-white/[0.08] flex items-center justify-between">
          <div className="flex items-center gap-2.5"><FileText className="w-5 h-5 text-[#38bdf8]"/><h3 className="font-semibold text-white text-sm">Resume — {PERSONAL_INFO.name}</h3></div>
          <div className="flex gap-2"><button onClick={()=>window.print()} className="btn-secondary-outline px-3 py-1.5 rounded-lg text-xs flex items-center gap-2"><Printer className="w-4 h-4"/> Print / PDF</button><button onClick={onClose} className="p-2 text-[#bdc8d1]" aria-label="Close"><X className="w-4 h-4"/></button></div>
        </div>
        <div className="p-6 sm:p-10 overflow-y-auto space-y-8 bg-[#0b0f19] text-[#dae2fd]">
          <header className="border-b border-white/[0.1] pb-6 space-y-2"><h1 className="text-3xl font-extrabold text-white">{PERSONAL_INFO.name}</h1><p className="text-sm text-[#8ed5ff]">{PERSONAL_INFO.title}</p><p className="text-xs text-[#87929a]">{PERSONAL_INFO.location}</p><a className="text-xs text-[#38bdf8]" href={\`mailto:\${PERSONAL_INFO.email}\`}>{PERSONAL_INFO.email}</a><div className="flex flex-wrap gap-4 text-xs"><a className="text-[#38bdf8]" href={PERSONAL_INFO.github} target="_blank" rel="noreferrer"><Github className="inline w-3 h-3"/> GitHub</a><a className="text-[#38bdf8]" href={PERSONAL_INFO.linkedin} target="_blank" rel="noreferrer"><Linkedin className="inline w-3 h-3"/> LinkedIn</a><a className="text-[#38bdf8]" href={PERSONAL_INFO.vercel} target="_blank" rel="noreferrer"><ExternalLink className="inline w-3 h-3"/> Vercel</a></div></header>
          <section className="space-y-3"><h2 className="font-mono text-xs uppercase tracking-wider text-[#38bdf8] font-bold flex items-center gap-2"><GraduationCap className="w-4 h-4"/> Education</h2><div className="p-4 rounded-lg bg-[#0f172a] border border-white/[0.08]"><h3 className="font-semibold text-white">{PERSONAL_INFO.degree}</h3><p className="text-xs text-[#8ed5ff] mt-1">{PERSONAL_INFO.institution}, Bengaluru · {PERSONAL_INFO.studyPeriod}</p><p className="text-xs text-[#87929a] mt-2">Current CGPA: 8.3</p></div></section>
          <section className="space-y-3"><h2 className="font-mono text-xs uppercase tracking-wider text-[#38bdf8] font-bold">Professional Summary</h2><p className="text-sm text-[#bdc8d1] leading-relaxed">{PERSONAL_INFO.bio}</p></section>
          <section className="space-y-3"><h2 className="font-mono text-xs uppercase tracking-wider text-[#38bdf8] font-bold">Technical Skills</h2><div className="flex flex-wrap gap-2">{SKILLS.map((s)=><span key={s.name} className="badge-chip px-2 py-1 rounded text-xs">{s.name}</span>)}</div></section>
          <section className="space-y-3"><h2 className="font-mono text-xs uppercase tracking-wider text-[#38bdf8] font-bold">Projects</h2>{PROJECTS.map((p)=><div key={p.id} className="p-4 rounded-lg bg-[#0f172a] border border-white/[0.08] space-y-2"><h3 className="font-semibold text-white">{p.title}</h3><p className="text-xs text-[#bdc8d1]">{p.description}</p>{p.githubUrl&&<a href={p.githubUrl} target="_blank" rel="noreferrer" className="text-xs text-[#38bdf8]">GitHub repository ↗</a>}</div>)}</section>
          <section className="space-y-3"><h2 className="font-mono text-xs uppercase tracking-wider text-[#38bdf8] font-bold">Achievements & Technical Development</h2><ul className="list-disc pl-5 space-y-2 text-sm text-[#bdc8d1]">{ACHIEVEMENTS.map((a)=><li key={a}>{a}</li>)}</ul></section>
          <section><h2 className="font-mono text-xs uppercase tracking-wider text-[#38bdf8] font-bold mb-3">Areas of Interest</h2><div className="flex flex-wrap gap-2">{AREAS_OF_INTEREST.map((a)=><span key={a} className="badge-chip px-2 py-1 rounded text-xs">{a}</span>)}</div></section>
          <p className="text-xs text-[#87929a] border-t border-white/[0.08] pt-4">Certifications: certificate details will be added when supplied.</p>
        </div>
      </div>
    </div>
  );
};
