import { ArrowUp, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { profile } from "../Portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.07] py-8">
      <div className="section-wrap flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium text-white">{profile.name}</p>
          <p className="mt-1 text-xs text-slate-500">Clinical bioinformatics · Computational biology</p>
        </div>
        <div className="flex items-center gap-4 text-slate-400">
          <a href={`mailto:${profile.email}`} aria-label="Email" className="hover:text-mint"><Mail size={17} /></a>
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-mint"><FaGithub size={17} /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-mint"><FaLinkedin size={17} /></a>
          <a href="#home" aria-label="Back to top" className="ml-3 inline-flex items-center gap-2 text-xs hover:text-mint">Back to top <ArrowUp size={14} /></a>
        </div>
      </div>
      <div className="section-wrap mt-7 text-[11px] text-slate-600">© {new Date().getFullYear()} {profile.name}. Built with curiosity and care.</div>
    </footer>
  );
}
