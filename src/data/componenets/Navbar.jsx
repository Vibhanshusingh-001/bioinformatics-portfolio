
import { useState, useEffect } from "react";
import {
  Menu,
  X,
  ArrowUpRight,
  Dna,
  ChevronRight,
} from "lucide-react";
import { navigation, profile } from "../Portfolio";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-[#DCE5DD] bg-[#F6F7F2]/95 shadow-sm backdrop-blur-xl"
            : "border-b border-transparent bg-[#F6F7F2]/80 backdrop-blur-md"
        }`}
      >
        <nav className="section-wrap flex h-[76px] items-center justify-between">

          {/* Logo and identity */}
          <a
            href="#home"
            onClick={() => setOpen(false)}
            className="group flex items-center gap-3"
          >
            <span className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl border border-[#D6E2D8] bg-[#EAF1E9] text-[#547C68] transition-all duration-300 group-hover:border-[#547C68] group-hover:bg-[#547C68] group-hover:text-white">
              <Dna size={23} strokeWidth={1.7} />
            </span>

            <span className="flex flex-col">
              <span className="text-sm font-bold tracking-tight text-[#172B32]">
                {profile.name}
              </span>

              <span className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.19em] text-[#829087]">
                Genomics · Bioinformatics
              </span>
            </span>
          </a>

          {/* Desktop navigation */}
          <div className="hidden items-center gap-8 lg:flex">
            {navigation.map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="group relative py-2 text-[12px] font-medium tracking-wide text-[#65736D] transition-colors duration-200 hover:text-[#294D39]"
              >
                {label}

                <span className="absolute bottom-0 left-0 h-[2px] w-0 rounded-full bg-[#547C68] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}

            {/* Contact button */}
            <a
              href={`mailto:${profile.email}`}
              className="group inline-flex items-center gap-2 rounded-full bg-[#547C68] px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#3F6651] hover:shadow-md"
            >
              Let's connect
              <ArrowUpRight
                size={14}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#DCE5DD] bg-white text-[#547C68] transition-all hover:border-[#547C68] hover:bg-[#EAF1E9] lg:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>

        {/* Mobile navigation */}
        <div
          className={`grid transition-all duration-300 ease-in-out lg:hidden ${
            open
              ? "grid-rows-[1fr] opacity-100"
              : "pointer-events-none grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            <div className="border-t border-[#DCE5DD] bg-[#F6F7F2] px-6 pb-6 pt-4">
              <div className="flex flex-col gap-1">
                {navigation.map(([label, href], index) => (
                  <a
                    key={href}
                    href={href}
                    onClick={() => setOpen(false)}
                    className="group flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium text-[#42564B] transition-colors hover:bg-[#EAF1E9] hover:text-[#294D39]"
                  >
                    <span>
                      <span className="mr-3 font-mono text-[10px] text-[#9BA99F]">
                        0{index + 1}
                      </span>
                      {label}
                    </span>

                    <ChevronRight
                      size={16}
                      className="text-[#9BA99F] transition-transform group-hover:translate-x-1 group-hover:text-[#547C68]"
                    />
                  </a>
                ))}

                <a
                  href={`mailto:${profile.email}`}
                  onClick={() => setOpen(false)}
                  className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-[#547C68] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#3F6651]"
                >
                  Let's connect
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile menu backdrop */}
      {open && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-40 bg-[#172B32]/20 backdrop-blur-[2px] lg:hidden"
        />
      )}
    </>
  );
}
