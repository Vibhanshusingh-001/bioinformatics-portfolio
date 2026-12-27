
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Dna,
  Microscope,
  Code2,
  Activity,
  Database,
  Workflow,
  ArrowUpRight,
  ChevronRight,
  FlaskConical,
} from "lucide-react";
import SectionHeading from "./SectionHeading";

const focusAreas = [
  {
    id: "genomics",
    label: "Clinical Genomics",
    icon: Dna,
    title: "From sequencing data to clinical insights.",
    description:
      "Working with clinical NGS data, variant analysis, somatic and germline calling, CNV, MSI and fusion analysis.",
    tags: ["WES", "Variant Calling", "CNV", "MSI", "Fusion"],
  },
  {
    id: "engineering",
    label: "Software Engineering",
    icon: Code2,
    title: "Building tools around biological data.",
    description:
      "Developing Python-based tools, pre-QC automation, Flask dashboards and reproducible NGS workflows.",
    tags: ["Python", "Flask", "Nextflow", "Bash", "APIs"],
  },
  {
    id: "research",
    label: "Computational Research",
    icon: Microscope,
    title: "Exploring biology through computation.",
    description:
      "Interested in precision oncology, multi-omics, transcriptomics and machine learning for biomedical research.",
    tags: ["Multi-omics", "RNA-seq", "ML", "Cancer Biology"],
  },
];

const achievements = [
  { value: "2+", label: "Years in clinical bioinformatics" },
  { value: "1,000+", label: "Clinical samples processed" },
  { value: "200+", label: "Clinical samples validation" },
];

const workflow = [
  { label: "NGS Data", detail: "FASTQ", icon: Database },
  { label: "Analysis", detail: "QC · Alignment · variant calling", icon: Workflow },
  { label: "Interpretation", detail: "Variants · Biomarkers", icon: Microscope },
  { label: "Clinical Insight", detail: "Precision oncology", icon: Activity },
];

export default function About() {
  const [activeFocus, setActiveFocus] = useState("genomics");

  const selectedFocus =
    focusAreas.find((item) => item.id === activeFocus) || focusAreas[0];

  return (
    <section
      id="about"
      className="relative overflow-hidden border-y border-white/[0.06] bg-[#0b1413] py-24"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-emerald-500/[0.06] blur-[100px]" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-teal-500/[0.05] blur-[100px]" />

      <div className="section-wrap relative">
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          {/* Left introduction */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <SectionHeading
              eyebrow="01 / About"
              title="Biology meets computation."
            />

            <p className="mt-7 max-w-md text-base leading-8 text-slate-400">
              I joined {" "} 

              <span className="font-medium text-emerald-400">4baseCare</span>,
              as an intern in August 2025 working at the intersection of genomic data analysis and software development.  Along the way I processed cancer panels, whole exomes and cfDNA for labs across India, Nepal and Dubai, and helped grow the team that runs it today.
            </p>

            <p className="mt-4 max-w-md text-base leading-8 text-slate-400">
             
            </p>


          </motion.div>

          {/* Right interactive focus panel */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="rounded-2xl border border-white/[0.08] bg-[#101d1b]/80 p-5 sm:p-7"
          >
            <div className="mb-6 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                Areas of focus
              </span>
              <span className="flex items-center gap-2 text-xs text-emerald-400">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                Exploring & building
              </span>
            </div>

            <div className="grid gap-2 sm:grid-cols-3">
              {focusAreas.map((area) => {
                const Icon = area.icon;
                const isActive = activeFocus === area.id;

                return (
                  <button
                    key={area.id}
                    onClick={() => setActiveFocus(area.id)}
                    className={`flex items-center gap-2 rounded-xl border p-3 text-left text-xs transition-all duration-300 ${
                      isActive
                        ? "border-emerald-400/40 bg-emerald-400/10 text-emerald-300"
                        : "border-white/[0.06] bg-white/[0.02] text-slate-400 hover:border-white/20 hover:text-white"
                    }`}
                  >
                    <Icon size={16} />
                    <span>{area.label}</span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={selectedFocus.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="mt-7 min-h-[170px]"
              >
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-400/20 bg-emerald-400/10 text-emerald-400">
                  <selectedFocus.icon size={22} />
                </div>

                <h3 className="text-xl font-semibold text-white">
                  {selectedFocus.title}
                </h3>

                <p className="mt-3 max-w-lg text-sm leading-7 text-slate-400">
                  {selectedFocus.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {selectedFocus.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-white/[0.05] px-2.5 py-1 text-xs text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Achievement metrics */}
        <div className="mt-16 grid gap-4 border-y border-white/[0.07] py-8 sm:grid-cols-3">
          {achievements.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <div className="text-3xl font-semibold tracking-tight text-white transition-colors group-hover:text-emerald-400 sm:text-4xl">
                {item.value}
              </div>
              <p className="mt-2 text-sm text-slate-500">{item.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Visual workflow */}
        <div className="mt-16">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
                My approach
              </p>
              <h3 className="mt-2 text-xl font-semibold text-white">
                From raw data to biological meaning.
              </h3>
            </div>
            <Dna className="hidden text-emerald-400/50 sm:block" size={32} />
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {workflow.map((step, index) => {
              const Icon = step.icon;

              return (
                <motion.div
                  key={step.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.12 }}
                  className="group relative rounded-xl border border-white/[0.07] bg-white/[0.025] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/30 hover:bg-emerald-400/[0.04]"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-400/10 text-emerald-400">
                      <Icon size={20} />
                    </div>
                    <span className="font-mono text-xs text-slate-600">
                      0{index + 1}
                    </span>
                  </div>

                  <h4 className="font-semibold text-slate-200">
                    {step.label}
                  </h4>
                  <p className="mt-1 text-xs text-slate-500">
                    {step.detail}
                  </p>

                  {index !== workflow.length - 1 && (
                    <ChevronRight
                      size={16}
                      className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 text-emerald-400/50 lg:block"
                    />
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
