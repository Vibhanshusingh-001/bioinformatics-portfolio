import { motion } from "framer-motion";
import { Microscope } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Tag from "./Tag";
import { research } from "../Portfolio";

export default function Research() {
  return (
    <section id="research" className="section-pad">
      <div className="section-wrap">
        <SectionHeading eyebrow="04 / Research" title="Computational approaches to biological questions." description="Selected research work spanning cancer biology, host–pathogen interactions, microbiomes, single-cell biology, and gene regulation." />
        <div className="grid gap-4 lg:grid-cols-2">
          {research.map((item, index) => (
            <motion.article key={item.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.05 }} className="card-surface p-7">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-mint">{item.category}</span>
                <Microscope size={18} className="text-slate-600" />
              </div>
              <h3 className="mt-6 text-xl font-semibold leading-snug text-white">{item.title}</h3>
              <p className="mt-4 text-sm leading-7 text-slate-400">{item.description}</p>
              <div className="mt-6 flex flex-wrap gap-2">{item.methods.map((method) => <Tag key={method}>{method}</Tag>)}</div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
