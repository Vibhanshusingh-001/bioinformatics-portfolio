import { Award, BookOpen } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { certifications, events } from "../Portfolio";

export default function Certifications() {
  return (
    <section id="learning" className="section-pad border-y border-white/[0.06] bg-[#0b1413]">
      <div className="section-wrap">
        <SectionHeading eyebrow="07 / Continuous learning" title="Learning is part of the work." description="Selected training, courses, workshops, and scientific meetings." />
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h3 className="mb-6 flex items-center gap-3 text-lg font-semibold text-white"><Award className="text-mint" size={20} /> Courses & certifications</h3>
            <div className="space-y-3">
              {certifications.map((item) => <div key={item} className="flex gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] p-4 text-sm leading-6 text-slate-300"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-mint" />{item}</div>)}
            </div>
          </div>
          <div>
            <h3 className="mb-6 flex items-center gap-3 text-lg font-semibold text-white"><BookOpen className="text-mint" size={20} /> Conferences & workshops</h3>
            <div className="space-y-3">
              {events.map((item) => <div key={item} className="flex gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] p-4 text-sm leading-6 text-slate-300"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300" />{item}</div>)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
