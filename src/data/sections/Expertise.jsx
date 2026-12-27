import { motion } from "framer-motion";
import { Activity, Code2, Dna, Workflow } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Tag from "./Tag";
import { expertise, skillGroups } from "../Portfolio";

const icons = [Dna, Workflow, Activity, Code2];

export default function Expertise() {
  return (
    <section id="expertise" className="section-pad">
      <div className="section-wrap">
        <SectionHeading eyebrow="02 / Expertise" title="The science, the systems, and the tools." description="A practical toolkit shaped by clinical analysis, research projects, and the software that connects them." />
        <div className="grid gap-4 md:grid-cols-2">
          {expertise.map((item, index) => {
            const Icon = icons[index];
            return (
              <motion.article key={item.number} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.06 }} className="card-surface group p-7 transition hover:-translate-y-1 hover:border-mint/30">
                <div className="flex items-start justify-between">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl border border-mint/20 bg-mint/[0.08] text-mint"><Icon size={22} /></div>
                  <span className="font-mono text-xs text-slate-600">{item.number}</span>
                </div>
                <h3 className="mt-7 text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-3 min-h-20 text-sm leading-7 text-slate-400">{item.description}</p>
                <div className="mt-6 flex flex-wrap gap-2">{item.tags.map((tag) => <Tag key={tag}>{tag}</Tag>)}</div>
              </motion.article>
            );
          })}
        </div>
        <div className="mt-5">
          <p className="mb-7 font-mono text-xs uppercase tracking-[0.25em] text-mint">Technical toolbox</p>
          <div className="grid gap-4 md:grid-cols-2">
            {skillGroups.map((group) => (
              <div key={group.title} className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6">
                <h3 className="mb-4 text-sm font-semibold text-white">{group.title}</h3>
                <div className="flex flex-wrap gap-2">{group.items.map((item) => <Tag key={item}>{item}</Tag>)}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
