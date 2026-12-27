import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import SectionHeading from "./SectionHeading";
import { profile } from "../Portfolio";

export default function Contact() {
  return (
    <section id="contact" className="section-pad">
      <div className="section-wrap">
        <div className="rounded-[2rem] border border-mint/20 bg-[radial-gradient(ellipse_at_top_right,_rgba(105,224,189,0.12),_transparent_55%),#101c1a] p-8 sm:p-12 lg:p-16">
          <SectionHeading eyebrow="08 / Contact" title="Good science starts with a conversation." description="Interested in clinical genomics, computational biology, research collaborations, or building useful bioinformatics tools? I would be glad to connect." />
          <div className="flex flex-col justify-between gap-10 border-t border-white/10 pt-8 md:flex-row md:items-end">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Email</p>
              <a href={`mailto:${profile.email}`} className="mt-2 inline-block break-all text-xl font-medium text-white transition hover:text-mint sm:text-2xl">{profile.email}</a>
              <p className="mt-5 flex items-center gap-2 text-sm text-slate-400"><MapPin size={15} className="text-mint" /> {profile.location}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 rounded-full bg-mint px-5 py-3 text-sm font-semibold text-ink transition hover:bg-white">Write an email <ArrowUpRight size={16} /></a>
              <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm text-white transition hover:border-mint hover:text-mint"><FaGithub size={16} /> GitHub</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm text-white transition hover:border-mint hover:text-mint"><FaLinkedin size={16} /> LinkedIn</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
