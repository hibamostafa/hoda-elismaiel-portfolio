import React, { useRef, useState } from "react";
import {
  motion,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  Briefcase,
  MapPin,
  Calendar,
  TrendingUp,
  GraduationCap,
  Layers,
  ArrowUpRight,
} from "lucide-react";

interface ExperienceItem {
  id: string;
  index: string;
  year: string;
  isCurrent?: boolean;
  role: string;
  company: string;
  location: string;
  category: string;
  icon: React.ElementType;
  highlights: string[];
  tags: string[];
}

const experiences: ExperienceItem[] = [
  {
    id: "young-investor",
    index: "01",
    year: "Sep 2026 — Present",
    isCurrent: true,
    role: "Founder & Educational Program Director",
    company: '"The Young Investor" Venture',
    location: "Lebanon",
    category: "Venture Leadership & Financial Education",
    icon: TrendingUp,
    highlights: [
      'Founding and directing "The Young Investor" venture, delivering specialized youth financial literacy workshops and institutional partnership proposals for K–12 schools.',
      "Designing age-tailored financial curricula covering core concepts: smart budgeting, saving strategies, basic economics, entrepreneurship, and practical investment principles.",
      "Facilitating hands-on, interactive student workshops and financial clubs—fostering critical thinking, decision-making, and personal money management skills while managing institutional partnerships and school administration relations.",
      "120+ students piloted; UN/UNICEF GIL and Nawaya incubation experience.",
    ],
    tags: [
      "K–12 Curricula",
      "Smart Budgeting",
      "Saving Strategies",
      "Entrepreneurship",
      "Practical Investing",
      "School Partnerships",
      "1-on-1 Mentoring",
    ],
  },
  {
    id: "prodigi-mind",
    index: "02",
    year: "Dec 2024 — Sep 2026",
    role: "Academic Tutor & Research Assistant",
    company: "Educational Support Center",
    location: "South Lebanon",
    category: "Higher Education & Economic Research",
    icon: GraduationCap,
    highlights: [
      "Instructed university-level students in Microeconomics, Macroeconomics, Monetary Analysis, Public Administration, and Feasibility Studies.",
      "Developed comprehensive academic course materials, analytical problem sets, and case studies while mentoring students in research methodology.",
    ],
    tags: [
      "Microeconomics",
      "Macroeconomics",
      "Monetary Analysis",
      "Public Administration",
      "Feasibility Studies",
      "Research Methodology",
      "K–12 (80% APPLIED SIMULATION)",
    ],
  },
  {
    id: "kamaplast",
    index: "03",
    year: "Aug 2022 — Sep 2024",
    role: "Sales, Logistics & Administrative Coordinator",
    company: "Kamaplast Industrial S.A.R.L.",
    location: "South Lebanon",
    category: "FINANCIAL RECORDS, BILLING & LOGISTICS",
    icon: Layers,
    highlights: [
      "Managed financial records, billing operations, and client communications using Odoo ERP software.",
      "Coordinated administrative procedures and logistics tracking to ensure high operational efficiency.",
    ],
    tags: [
      "Odoo ERP",
      "Financial Records",
      "Billing Operations",
      "Client Communications",
      "Logistics Tracking",
    ],
  },
];

const ProfessionalJourney = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState<string>("young-investor");

  // Scroll-driven timeline progress rail
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 0.75", "end 0.75"],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  const scrollToRole = (id: string) => {
    setActiveIndex(id);
    const el = document.getElementById(`exp-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-[#FAF9F5] overflow-x-clip font-['Plus_Jakarta_Sans',sans-serif]"
    >
      {/* Subtle Background Ledger Grid & Soft Glow (matches Hero) */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-[0.05] bg-[linear-gradient(to_right,#2F3F3B_1px,transparent_1px),linear-gradient(to_bottom,#2F3F3B_1px,transparent_1px)] bg-[size:64px_64px]" />
        <div className="absolute top-24 right-0 w-[40vw] h-[40vw] bg-gradient-to-bl from-[#BCC7B8]/30 via-[#A88B5B]/10 to-transparent blur-[110px] rounded-full" />
      </div>

      <div className="container relative z-10 mx-auto px-6 lg:px-16">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          
          {/* LEFT STICKY COLUMN: Editorial Title & Quick Index Rail */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7 }}
              className="space-y-4"
            >
              <div className="inline-flex items-center gap-3">
                <span className="h-[1px] w-6 bg-[#A88B5B]" />
                <span className="font-['JetBrains_Mono',monospace] text-[10px] uppercase tracking-[0.3em] font-bold text-[#A88B5B]">
                  Career Ledger
                </span>
              </div>

              <h2 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold tracking-tight text-[#2F3F3B] leading-[1.06]">
                Professional <br />
                <span className="font-['Cormorant_Garamond',serif] italic font-semibold text-[#A88B5B] text-[1.12em]">
                  Experience.
                </span>
              </h2>

              <p className="text-sm md:text-base text-[#4A5850] font-normal leading-relaxed max-w-sm pt-2">
                A progression from industrial ERP &amp; financial operations to
                university economics instruction—culminating in leading youth
                investment education across schools.
              </p>
            </motion.div>

            {/* Interactive Role Navigator (Desktop) */}
            <div className="hidden lg:flex flex-col gap-2.5 pt-4 border-t border-[#BCC7B8]/60">
              <p className="font-['JetBrains_Mono',monospace] text-[9px] uppercase tracking-[0.25em] text-[#4A5850]/75 mb-1">
                Milestones
              </p>
              {experiences.map((exp) => {
                const isActive = activeIndex === exp.id;
                return (
                  <button
                    key={exp.id}
                    onClick={() => scrollToRole(exp.id)}
                    className={`group flex items-center justify-between text-left px-4 py-3 rounded-xl border transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "bg-[#2F3F3B] text-[#FAF9F5] border-[#2F3F3B] shadow-md shadow-[#2F3F3B]/10"
                        : "bg-white/60 text-[#4A5850] border-[#BCC7B8]/50 hover:border-[#A88B5B]/60 hover:bg-white"
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`font-['JetBrains_Mono',monospace] text-[10px] font-bold ${
                          isActive ? "text-[#A88B5B]" : "text-[#4A5850]/70"
                        }`}
                      >
                        {exp.index}
                      </span>
                      <span className="text-xs font-semibold truncate">
                        {exp.company.replace(/"/g, "")}
                      </span>
                    </div>
                    <ArrowUpRight
                      size={14}
                      className={`flex-shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                        isActive ? "text-[#A88B5B]" : "text-[#4A5850]/40"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* RIGHT COLUMN: Scroll-Animated Vertical Timeline & Detailed Cards */}
          <div ref={timelineRef} className="lg:col-span-8 relative pl-6 sm:pl-10">
            
            {/* Static Background Track Line */}
            <div className="absolute left-[7px] sm:left-[11px] top-4 bottom-4 w-[2px] bg-[#BCC7B8]/40 rounded-full" />

            {/* Animated Gold Scroll-Progress Line */}
            <motion.div
              style={{ scaleY, transformOrigin: "top" }}
              className="absolute left-[7px] sm:left-[11px] top-4 bottom-4 w-[2px] bg-gradient-to-b from-[#A88B5B] via-[#2F3F3B] to-[#A88B5B] rounded-full"
            />

            <div className="space-y-10">
              {experiences.map((exp, idx) => {
                const IconComponent = exp.icon;
                const isActive = activeIndex === exp.id;

                return (
                  <motion.div
                    id={`exp-${exp.id}`}
                    key={exp.id}
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    onViewportEnter={() => setActiveIndex(exp.id)}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.7,
                      delay: idx * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    onMouseEnter={() => setActiveIndex(exp.id)}
                    className="relative group"
                  >
                    {/* Timeline Node Dot */}
                    <div
                      className={`absolute -left-[25px] sm:-left-[37px] top-8 flex items-center justify-center w-4 h-4 sm:w-5 sm:h-5 rounded-full border-2 transition-all duration-500 ${
                        exp.isCurrent || isActive
                          ? "bg-[#2F3F3B] border-[#A88B5B] scale-110 shadow-[0_0_0_4px_rgba(168,139,91,0.18)]"
                          : "bg-[#FAF9F5] border-[#BCC7B8] group-hover:border-[#A88B5B]"
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          exp.isCurrent
                            ? "bg-[#A88B5B] animate-pulse"
                            : "bg-[#A88B5B]"
                        }`}
                      />
                    </div>

                    {/* Experience Spotlight Card */}
                    <div
                      className={`relative rounded-2xl p-6 sm:p-8 lg:p-9 transition-all duration-500 border ${
                        exp.isCurrent
                          ? "bg-white border-[#A88B5B]/55 shadow-xl shadow-[#2F3F3B]/[0.06]"
                          : "bg-white/85 border-[#BCC7B8]/60 hover:bg-white hover:border-[#A88B5B]/60 hover:shadow-xl hover:shadow-[#2F3F3B]/[0.05]"
                      }`}
                    >
                      {/* Subtle Left Gold Accent Bar on Hover / Current */}
                      <div
                        className={`absolute left-0 top-6 bottom-6 w-[3px] rounded-r-full transition-all duration-500 ${
                          exp.isCurrent || isActive
                            ? "bg-[#A88B5B] opacity-100"
                            : "bg-[#2F3F3B] opacity-0 group-hover:opacity-100"
                        }`}
                      />

                      {/* Card Header: Meta Info & Status */}
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="font-['JetBrains_Mono',monospace] text-[10px] font-bold px-2.5 py-1 rounded-md bg-[#2F3F3B] text-[#A88B5B]">
                            {exp.index}
                          </span>
                          <span className="font-['JetBrains_Mono',monospace] text-[10px] font-bold uppercase tracking-wider text-[#4A5850] flex items-center gap-1.5">
                            <Calendar size={12} className="text-[#A88B5B]" />
                            {exp.year}
                          </span>
                          <span className="text-[#BCC7B8]">•</span>
                          <span className="font-['JetBrains_Mono',monospace] text-[10px] font-medium uppercase tracking-wider text-[#4A5850] flex items-center gap-1">
                            <MapPin size={12} className="text-[#A88B5B]" />
                            {exp.location}
                          </span>
                        </div>

                        {exp.isCurrent && (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2F3F3B]/5 border border-[#A88B5B]/40 font-['JetBrains_Mono',monospace] text-[9px] font-bold uppercase tracking-widest text-[#2F3F3B]">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#A88B5B] animate-pulse" />
                            Current Venture
                          </span>
                        )}
                      </div>

                      {/* Role Title & Organization */}
                      <div className="flex items-start justify-between gap-4 mb-6">
                        <div className="space-y-1.5">
                          <p className="font-['JetBrains_Mono',monospace] text-[10px] uppercase tracking-[0.2em] text-[#A88B5B] font-bold">
                            {exp.category}
                          </p>
                          <h3 className="text-xl sm:text-2xl font-bold text-[#2F3F3B] tracking-tight group-hover:text-[#2F3F3B] transition-colors">
                            {exp.role}
                          </h3>
                          <p className="text-sm sm:text-base font-medium text-[#4A5850] flex items-center gap-2">
                            <Briefcase size={15} className="text-[#A88B5B]" />
                            {exp.company}
                          </p>
                        </div>

                        {/* Minimalist Icon Seal */}
                        <div className="hidden sm:flex w-11 h-11 rounded-xl bg-[#FAF9F5] border border-[#BCC7B8]/60 items-center justify-center text-[#2F3F3B] group-hover:bg-[#2F3F3B] group-hover:text-[#A88B5B] group-hover:border-[#2F3F3B] transition-all duration-300 flex-shrink-0">
                          <IconComponent size={19} strokeWidth={1.8} />
                        </div>
                      </div>

                      {/* Detailed Bullet Points (Every detail spotlighted) */}
                      <ul className="space-y-3.5 mb-7 border-t border-[#BCC7B8]/40 pt-5">
                        {exp.highlights.map((point, bIdx) => (
                          <motion.li
                            key={bIdx}
                            initial={{ opacity: 0, x: -8 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{
                              duration: 0.45,
                              delay: 0.12 + bIdx * 0.08,
                            }}
                            className="flex items-start gap-3 text-sm sm:text-[15px] text-[#4A5850] leading-relaxed"
                          >
                            <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#A88B5B] flex-shrink-0" />
                            <span>{point}</span>
                          </motion.li>
                        ))}
                      </ul>

                      {/* Scannable Domain / Curriculum / Tool Chips */}
                      <div className="flex flex-wrap gap-2">
                        {exp.tags.map((tag, tIdx) => (
                          <span
                            key={tIdx}
                            className="font-['JetBrains_Mono',monospace] text-[10px] font-medium tracking-wide px-3 py-1.5 rounded-lg bg-[#FAF9F5] text-[#2F3F3B] border border-[#BCC7B8]/60 group-hover:border-[#A88B5B]/45 transition-colors duration-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProfessionalJourney;