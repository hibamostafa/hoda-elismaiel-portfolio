import React, { useState } from "react";
import { motion } from "framer-motion";
import { GraduationCap, BarChart2, Landmark } from "lucide-react";

const pillars = [
  {
    index: "01",
    icon: Landmark,
    title: "K–12 Financial Literacy",
    subtitle: "Curriculum & Venture Leadership",
    description:
      'Designing interactive K–12 curricula and leading student workshops as Founder of "The Young Investor" venture.',
  },
  {
    index: "02",
    icon: BarChart2,
    title: "Financial & Quantitative Analysis",
    subtitle: "Banking & Economic Rigor",
    description:
      "Combining Master's-level Financial & Banking Economics with quantitative research and structured analytical problem-solving.",
  },
  {
    index: "03",
    icon: GraduationCap,
    title: "Institutional Partnerships",
    subtitle: "Program Management & Empowerment",
    description:
      "Establishing lasting collaborations with schools and administrations while fostering youth empowerment and practical money skills.",
  },
];

const competencies = [
  "Financial Analysis",
  "Quantitative Research",
  "K–12 Curricula Design",
  "Student Workshops",
  "Institutional Partnerships",
  "Program Management",
  "Monetary & Banking Economics",
  "Youth Empowerment",
  "Budgeting & Investing",
];

const Overview = () => {
  const [activePillar, setActivePillar] = useState<string>("01");

  return (
    <section
      id="about"
      className="relative py-24 lg:py-32 bg-[#FAF9F5] text-[#2F3F3B] overflow-hidden font-['Plus_Jakarta_Sans',sans-serif]"
    >
      {/* 1. ARCHITECTURAL COLUMN GRID (Matches Experience & Hero) */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="container mx-auto h-full px-6 lg:px-16">
          <div className="h-full border-x border-[#2F3F3B]/[0.06] grid grid-cols-3">
            <div className="border-r border-[#2F3F3B]/[0.05]" />
            <div className="border-r border-[#2F3F3B]/[0.05]" />
          </div>
        </div>
      </div>

      <div className="container relative z-10 mx-auto px-6 lg:px-16">
        
        {/* 2. EDITORIAL SECTION HEADER */}
        <div className="pb-12 border-b border-[#BCC7B8]/70 mb-14">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="space-y-4"
          >
            <div className="inline-flex items-center gap-3">
              <span className="h-[1px] w-6 bg-[#A88B5B]" />
              <span className="font-['JetBrains_Mono',monospace] text-[10px] uppercase tracking-[0.3em] font-bold text-[#A88B5B]">
                01 / Academic &amp; Professional Summary
              </span>
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-[3.8rem] font-semibold tracking-tight text-[#2F3F3B] leading-[1.06]">
              Economist. Educator.{" "}
              <span className="font-['Cormorant_Garamond',serif] italic font-semibold text-[#A88B5B] text-[1.12em]">
                Founder.
              </span>
            </h2>
          </motion.div>
        </div>

        {/* 3. ASYMMETRIC BROADSHEET GRID */}
        <div className="grid lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          
          {/* LEFT SIDE: Summary Narrative, Academic Credential & Swiss Competency Matrix */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75 }}
            className="lg:col-span-7 space-y-10"
          >
            {/* Executive Lead Statement */}
            <div className="space-y-6">
              <p className="text-xl sm:text-2xl text-[#2F3F3B] font-normal leading-relaxed">
                Results-driven Economics graduate holding a{" "}
                <span className="font-semibold underline decoration-[#A88B5B]/70 underline-offset-4">
                  Master&apos;s Degree in Financial &amp; Banking Economics
                </span>{" "}
                and Founder of{" "}
                <span className="font-['Cormorant_Garamond',serif] italic font-semibold text-[#A88B5B] text-[1.18em]">
                  &ldquo;The Young Investor&rdquo;
                </span>{" "}
                venture.
              </p>

              <p className="text-base md:text-[17px] text-[#4A5850] font-light leading-relaxed max-w-2xl">
                Proven track record in designing interactive K–12 financial
                literacy curricula, leading student workshops, and establishing
                institutional partnerships. Combines financial analysis and
                quantitative research with a passion for youth empowerment
                skills and educational program management.
              </p>
            </div>

            {/* Academic & Venture Credential Strip */}
            <div className="grid sm:grid-cols-2 gap-6 py-6 border-y border-[#BCC7B8]/70">
              <div className="space-y-1.5">
                <p className="font-['JetBrains_Mono',monospace] text-[9px] uppercase tracking-[0.25em] text-[#A88B5B] font-bold">
                  Academic Qualification
                </p>
                <p className="text-sm sm:text-base font-semibold text-[#2F3F3B]">
                  Master&apos;s Degree in Financial &amp; Banking Economics
                </p>
              </div>

              <div className="space-y-1.5 sm:border-l sm:border-[#BCC7B8]/70 sm:pl-6">
                <p className="font-['JetBrains_Mono',monospace] text-[9px] uppercase tracking-[0.25em] text-[#A88B5B] font-bold">
                  Venture Leadership
                </p>
                <p className="text-sm sm:text-base font-semibold text-[#2F3F3B]">
                  Founder, &ldquo;The Young Investor&rdquo; Venture
                </p>
              </div>
            </div>

            {/* 3x3 Swiss Typographic Competency Grid (Replaces rounded pill cloud) */}
            <div className="space-y-4">
              <p className="font-['JetBrains_Mono',monospace] text-[10px] uppercase tracking-[0.25em] font-bold text-[#4A5850]">
                Core Domains &amp; Capabilities
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 border-t border-l border-[#BCC7B8]/70">
                {competencies.map((skill, i) => (
                  <div
                    key={i}
                    className="group border-r border-b border-[#BCC7B8]/70 px-4 py-3.5 bg-white/45 hover:bg-[#2F3F3B] transition-colors duration-300 flex items-center justify-between gap-2"
                  >
                    <span className="text-xs font-medium text-[#2F3F3B] group-hover:text-[#FAF9F5] transition-colors duration-300">
                      {skill}
                    </span>
                    <span className="font-['JetBrains_Mono',monospace] text-[9px] text-[#A88B5B] opacity-70 group-hover:opacity-100">
                      0{i + 1}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* RIGHT SIDE: Interactive Editorial Pillar Index */}
          <div className="lg:col-span-5 space-y-6">
            <div className="border-t border-b border-[#BCC7B8]/70 divide-y divide-[#BCC7B8]/70">
              {pillars.map((item, idx) => {
                const isActive = activePillar === item.index;
                const IconComponent = item.icon;

                return (
                  <motion.div
                    key={item.index}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.55, delay: idx * 0.08 }}
                    onMouseEnter={() => setActivePillar(item.index)}
                    onClick={() => setActivePillar(item.index)}
                    className="relative py-7 px-5 sm:px-6 transition-colors duration-300 cursor-default"
                  >
                    {/* Glide Background Highlight (`layoutId`) */}
                    {isActive && (
                      <motion.div
                        layoutId="aboutPillarHighlight"
                        transition={{
                          type: "spring",
                          stiffness: 260,
                          damping: 28,
                        }}
                        className="absolute inset-0 bg-white border-l-2 border-[#A88B5B] shadow-sm pointer-events-none"
                      />
                    )}

                    <div className="relative z-10 flex items-start gap-5">
                      <div
                        className={`w-11 h-11 flex items-center justify-center border transition-colors duration-300 flex-shrink-0 ${
                          isActive
                            ? "bg-[#2F3F3B] border-[#2F3F3B] text-[#A88B5B]"
                            : "bg-white/70 border-[#BCC7B8]/80 text-[#4A5850]"
                        }`}
                      >
                        <IconComponent size={19} strokeWidth={1.6} />
                      </div>

                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2 font-['JetBrains_Mono',monospace] text-[9px] uppercase tracking-[0.22em] text-[#A88B5B] font-bold">
                          <span>{item.index}</span>
                          <span className="text-[#BCC7B8]">/</span>
                          <span>{item.subtitle}</span>
                        </div>

                        <h3 className="text-base sm:text-lg font-bold text-[#2F3F3B] tracking-tight">
                          {item.title}
                        </h3>

                        <p className="text-sm text-[#4A5850] font-light leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Executive Thesis Banner */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-[#2F3F3B] text-[#FAF9F5] p-6 border-l-2 border-[#A88B5B]"
            >
              <p className="font-['JetBrains_Mono',monospace] text-[9px] uppercase tracking-[0.25em] text-[#A88B5B] font-bold mb-2">
                Core Synthesis
              </p>
              <p className="text-sm font-light leading-relaxed text-[#FAF9F5]/90">
                Quantitative Economics{" "}
                <span className="text-[#A88B5B] font-bold mx-1">×</span> Youth
                Financial Empowerment{" "}
                <span className="text-[#A88B5B] font-bold mx-1">×</span>{" "}
                Educational Program Management.
              </p>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Overview;