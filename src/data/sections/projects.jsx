import { motion } from "framer-motion";
import { ArrowUpRight, FlaskConical } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Tag from "./Tag";
import { projects } from "../Portfolio";

export default function Projects() {
  return (
    <section id="projects" className="section-pad border-y border-white/[0.06] bg-[#0b1413]">
      <div className="section-wrap">
        <SectionHeading eyebrow="05 / Selected projects" title="From raw reads to useful answers." description="A selection of academic and independent projects that demonstrate how I approach sequencing data, computational methods, and biological interpretation." />
        <div className="grid gap-4 md:grid-cols-2">
          {projects.map((project, index) => (
            <motion.article key={project.number} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.05 }} className="group card-surface flex flex-col p-7">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-mint">{project.number} / 05</span>
                <FlaskConical size={18} className="text-slate-600 transition group-hover:text-mint" />
              </div>
              <p className="mt-7 text-[10px] uppercase tracking-[0.18em] text-slate-500">{project.type}</p>
              <h3 className="mt-3 text-xl font-semibold leading-snug text-white">{project.title}</h3>
              <p className="mt-4 flex-1 text-sm leading-7 text-slate-400">{project.description}</p>
              <div className="mt-7 flex flex-wrap gap-2">{project.stack.map((item) => <Tag key={item}>{item}</Tag>)}</div>
            </motion.article>
          ))}
        </div>
        <a href="https://github.com/Vibhanshusingh-001" target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 text-sm text-mint transition hover:text-white">Explore GitHub profile <ArrowUpRight size={16} /></a>
      </div>
    </section>
  );
}
