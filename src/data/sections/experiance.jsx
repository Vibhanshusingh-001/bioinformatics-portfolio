import { motion } from "framer-motion";
import { BriefcaseBusiness, MapPin } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { experience } from "../Portfolio";

export default function Experience() {
  return (
    <section id="experience" className="section-pad border-y border-white/[0.06] bg-[#0b1413]">
      <div className="section-wrap">
        <SectionHeading eyebrow="03 / Experience" title="Building at the point where genomics meets the clinic." description="Professional experience in clinical bioinformatics, workflow development, validation, and genomics-focused software." />
        <div className="relative ml-2 border-l border-mint/25 pl-8 md:ml-6 md:pl-12">
          {experience.map((item, index) => (
            <motion.article key={item.role} initial={{ opacity: 0, x: 16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className={`relative ${index === 0 ? "pb-14" : ""}`}>
              <span className="absolute -left-[2.65rem] top-1 grid h-7 w-7 place-items-center rounded-full border border-mint/40 bg-ink text-mint md:-left-[3.15rem]"><BriefcaseBusiness size={13} /></span>
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                <div>
                  <p className="font-mono text-xs tracking-wider text-mint">{item.period}</p>
                  <h3 className="mt-3 text-2xl font-semibold text-white">{item.role}</h3>
                  <p className="mt-1 text-base text-slate-300">{item.organization}</p>
                  <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-slate-500"><MapPin size={13} /> {item.location}</p>
                </div>
                <span className="rounded-full border border-white/10 px-3 py-1 text-[10px] uppercase tracking-widest text-slate-500">{index === 0 ? "Current role" : "Internship"}</span>
              </div>
              <p className="mt-6 max-w-3xl text-sm leading-7 text-slate-400">{item.intro}</p>
              <ul className="mt-5 max-w-4xl space-y-3">
                {item.points.map((point) => <li key={point} className="flex gap-3 text-sm leading-7 text-slate-300"><span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-mint" />{point}</li>)}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
