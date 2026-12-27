import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Mail,
  MapPin,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { profile } from "../Portfolio";
import Tag from "./Tag";

const details = [
  { label: "Role", value: "Clinical Bioinformatician" },
  { label: "Org", value: "4baseCare Pvt. Ltd." },
  { label: "Education", value: "M.Tech Computational Biology" },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#0D1117] pt-24"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#547C68]/10 blur-3xl" />

      <div className="section-wrap relative grid w-full items-center gap-16 py-16 lg:grid-cols-[1.1fr_0.9fr]">

        {/* LEFT: Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          {/* Location */}
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#D6E2D8] bg-white/80 px-4 py-2 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#547C68]" />
            <MapPin size={13} className="text-[#547C68]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#547C68]">
              {profile.location}
            </span>
          </div>

          <p className="mb-4 font-mono text-sm tracking-[0.18em] text-[#829087]">
            HELLO, I'M
          </p>

          <h1 className="max-w-3xl text-5xl font-bold leading-[1.08] tracking-[-0.055em] text-white sm:text-6xl md:text-7xl">

            Vibhanshu Singh
            <span className="block text-[#547C68]"></span>
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-8 text-[#65736D] sm:text-lg">
            {profile.headline} 
          </p>

          {/* Expertise tags */}
          <div className="mt-8 flex flex-wrap gap-2">
            {[
              "Clinical Genomics",
              "NGS Workflows",
              "Multi-omics",
              "Python & R",
            ].map((item) => (
              <Tag key={item}>{item}</Tag>
            ))}
          </div>

          {/* Action buttons */}
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-3 rounded-full bg-[#547C68] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-[#3F6651] hover:shadow-lg"
            >
              Explore my work
              <ArrowUpRight
                size={17}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>

            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-[#D6E2D8] bg-white px-6 py-3.5 text-sm font-semibold text-[#42564B] transition-all duration-300 hover:-translate-y-1 hover:border-[#547C68] hover:text-[#547C68]"
            >
              <Mail size={16} />
              Get in touch
            </a>
          </div>

          {/* Social links */}
          <div className="mt-12 flex items-center gap-5 text-[#829087]">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="transition-colors hover:text-[#547C68]"
            >
              <FaGithub size={19} />
            </a>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="transition-colors hover:text-[#547C68]"
            >
              <FaLinkedin size={19} />
            </a>

            <span className="h-px w-12 bg-[#D6E2D8]" />

            <a
              href="#about"
              className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.17em] transition-colors hover:text-[#547C68]"
            >
              Scroll to explore
              <ArrowDown size={14} />
            </a>
          </div>
        </motion.div>

        {/* RIGHT: Terminal-style profile card */}
        <motion.div
          initial={{ opacity: 0, y: 25, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="relative mx-auto w-full max-w-[460px]"
        >
          {/* Soft glow */}
          <div className="absolute -inset-5 rounded-[2rem] bg-[#547C68]/10 blur-2xl" />

          <div className="relative overflow-hidden rounded-[1.35rem] border border-[#393345] bg-[#191622] shadow-2xl shadow-[#172B32]/20">

            {/* Terminal header */}
            <div className="flex h-11 items-center justify-between border-b border-white/[0.07] px-4 sm:px-5">
              <span className="font-mono text-[11px] tracking-wide text-[#B0AABA]">
              
              </span>

              <div className="flex items-center gap-1.5">
                {["#A99AEF", "#ED8D91", "#E7A16F", "#70C6B1"].map(
                  (color, index) => (
                    <span
                      key={index}
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: color }}
                    />
                  )
                )}
              </div>
            </div>

            {/* Profile photograph */}
            <div className="relative h-[350px] overflow-hidden bg-[#EAE9E3] sm:h-[405px]">

              <img
                src="/profile.jpg"
                alt="Vibhanshu Singh"
                className="h-full w-full object-cover object-center"
              />

              {/* Image corner brackets */}
              <div className="pointer-events-none absolute inset-4">
                <span className="absolute left-0 top-0 h-6 w-6 border-l-2 border-t-2 border-white/90" />
                <span className="absolute right-0 top-0 h-6 w-6 border-r-2 border-t-2 border-white/90" />
                <span className="absolute bottom-0 left-0 h-6 w-6 border-b-2 border-l-2 border-white/90" />
                <span className="absolute bottom-0 right-0 h-6 w-6 border-b-2 border-r-2 border-white/90" />
              </div>

              {/* Photo label */}
              <div className="absolute bottom-4 left-4 rounded-md border border-white/30 bg-black/40 px-3 py-1.5 backdrop-blur-md">
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-white">
                  
                </span>
              </div>
            </div>

            {/* Profile information */}
            <div className="px-5 py-3 sm:px-6">

              {details.map((item, index) => (
                <div
                  key={item.label}
                  className={`grid grid-cols-[90px_1fr] gap-3 py-3.5 sm:grid-cols-[105px_1fr] ${
                    index !== details.length - 1
                      ? "border-b border-dashed border-white/[0.09]"
                      : ""
                  }`}
                >
                  <span className="font-mono text-[11px] text-[#A49DB2]">
                    {item.label}
                  </span>

                  <span className="font-mono text-[11px] font-semibold leading-5 text-[#F0EDF5] sm:text-xs">
                    {item.value}
                  </span>
                </div>
              ))}

            </div>

            {/* Terminal footer */}
            <div className="flex items-center justify-between border-t border-white/[0.08] bg-[#15121D] px-5 py-3 sm:px-6">
              <span className="font-mono text-[9px] tracking-wider text-[#898296]">
                
              </span>

              <span className="flex items-center gap-2 font-mono text-[9px] text-[#70C6B1]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#70C6B1]" />
                
              </span>
            </div>
          </div>

          {/* Floating labels */}
          <div className="absolute -right-3 top-20 hidden rounded-lg border border-[#D6E2D8] bg-white px-3 py-2.5 shadow-lg sm:block">
            <p className="font-mono text-[9px] uppercase tracking-wider text-[#829087]">
              
            </p>
            <p className="mt-1 text-xs font-semibold text-[#547C68]">
              
            </p>
          </div>

          <div className="absolute -bottom-4 -left-4 hidden rounded-lg border border-[#D6E2D8] bg-white px-3 py-2.5 shadow-lg sm:block">
            <p className="font-mono text-[9px] uppercase tracking-wider text-[#829087]">
              
            </p>
            <p className="mt-1 text-xs font-semibold text-[#172B32]">
              
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
