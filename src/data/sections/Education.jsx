import { GraduationCap } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { education } from "../Portfolio";

export default function Education() {
  return (
    <section id="education" className="section-pad">
      <div className="section-wrap">
        <SectionHeading eyebrow="06 / Education" title="Academic foundations." />
        <div className="grid gap-4 md:grid-cols-2">
          {education.map((item) => (
            <article key={item.degree} className="card-surface p-7">
              <div className="grid h-11 w-11 place-items-center rounded-xl border border-mint/20 bg-mint/[0.08] text-mint"><GraduationCap size={21} /></div>
              <p className="mt-6 font-mono text-xs tracking-wider text-mint">{item.period}</p>
              <h3 className="mt-3 text-xl font-semibold text-white">{item.degree}</h3>
              <p className="mt-3 text-sm text-slate-300">{item.institution}</p>
              <p className="mt-2 text-xs text-slate-500">{item.place}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
