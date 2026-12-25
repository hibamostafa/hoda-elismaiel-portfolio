import React, { useState } from "react";
import { motion } from "framer-motion";
import { BookOpen, Cpu, Languages, Award } from "lucide-react";

const youthEducationSkills = [
  {
    code: "01",
    name: "K–12 Curriculum Development",
    focus: "Age-Tailored Financial Design",
  },
  {
    code: "02",
    name: "Financial Literacy Workshops",
    focus: "Interactive Classroom Delivery",
  },
  {
    code: "03",
    name: "School Club Facilitation",
    focus: "Applied Student Clubs",
  },
  {
    code: "04",
    name: "Student & School Mentoring",
    focus: "Youth & Institutional Guidance",
  },
  {
    code: "05",
    name: "Financial Analysis",
    focus: "Quantitative Evaluation",
  },
  {
    code: "06",
    name: "Budgeting",
    focus: "Personal & Educational Planning",
  },
];

const analyticalTools = [
  { name: "EViews", category: "Econometric Modeling & Time Series" },
  { name: "SPSS", category: "Statistical & Quantitative Research" },
  { name: "Odoo ERP", category: "Financial Records & Billing Operations" },
  { name: "MS Office Suite", category: "Analytical Reporting & Curriculum Docs" },
];

const languageCredentials = [
  {
    language: "Arabic",
    level: "Native",
    note: "Full Academic & Professional Fluency",
  },
  {
    language: "English",
    level: "Professional Proficiency",
    note: "IELTS Academic Certified (2025)",
    certified: true,
  },
];

const Skills = () => {
  const [hoveredTool, setHoveredTool] = useState<string | null>("EViews");

  return (
    <section
      id="skills"
      className="relative py-24 lg:py-32 bg-[#FAF9F5] text-[#2F3F3B] overflow-hidden font-['Plus_Jakarta_Sans',sans-serif]"
    >
      {/* 1. ARCHITECTURAL COLUMN GRID (Consistent across sections) */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="container mx-auto h-full px-6 lg:px-16">
          <div className="h-full border-x border-[#2F3F3B]/[0.06] grid grid-cols-3">
            <div className="border-r border-[#2F3F3B]/[0.05]" />
            <div className="border-r border-[#2F3F3B]/[0.05]" />
          </div>
        </div>
      </div>

      <div className="container relative z-10 mx-auto px-6 lg:px-16">
        
        {/* 2. EDITORIAL HEADER */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-[#BCC7B8]/70 mb-14">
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
                03 / Skills &amp; Competencies
              </span>
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-[3.8rem] font-semibold tracking-tight text-[#2F3F3B] leading-[1.06]">
              Professional{" "}
              <span className="font-['Cormorant_Garamond',serif] italic font-semibold text-[#A88B5B] text-[1.12em]">
                Expertise
              </span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="text-sm text-[#4A5850] font-light max-w-sm leading-relaxed"
          >
            Combining classroom financial pedagogy with econometric software,
            enterprise ERP systems, and bilingual academic fluency.
          </motion.p>
        </div>

        {/* 3. PRIMARY DOMAIN: YOUTH FINANCIAL EDUCATION (2x3 Architectural Grid) */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <BookOpen size={16} className="text-[#A88B5B]" strokeWidth={1.8} />
            <h3 className="font-['JetBrains_Mono',monospace] text-[11px] uppercase tracking-[0.25em] font-bold text-[#2F3F3B]">
              Youth Financial Education
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#BCC7B8]/70">
            {youthEducationSkills.map((skill, idx) => (
              <motion.div
                key={skill.code}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                className="group relative border-r border-b border-[#BCC7B8]/70 p-7 sm:p-8 bg-white/55 hover:bg-[#2F3F3B] transition-colors duration-300"
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="font-['JetBrains_Mono',monospace] text-[10px] font-bold text-[#A88B5B] tracking-widest">
                    {skill.code}
                  </span>
                  <span className="w-4 h-[1px] bg-[#BCC7B8]/70 group-hover:w-7 group-hover:bg-[#A88B5B] transition-all duration-300" />
                </div>

                <h4 className="text-lg font-semibold text-[#2F3F3B] group-hover:text-[#FAF9F5] transition-colors duration-300 mb-1.5">
                  {skill.name}
                </h4>

                <p className="font-['JetBrains_Mono',monospace] text-[10px] uppercase tracking-wider text-[#4A5850]/80 group-hover:text-[#BCC7B8] transition-colors duration-300">
                  {skill.focus}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 4. SECONDARY SPLIT: QUANTITATIVE & ERP TOOLS + LANGUAGES */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          
          {/* Left (7 cols): Tools & Technical Stack Ledger */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-7 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Cpu size={16} className="text-[#A88B5B]" strokeWidth={1.8} />
                <h3 className="font-['JetBrains_Mono',monospace] text-[11px] uppercase tracking-[0.25em] font-bold text-[#2F3F3B]">
                  Tools &amp; Analytical Software
                </h3>
              </div>

              <div className="border-t border-b border-[#BCC7B8]/70 divide-y divide-[#BCC7B8]/60 bg-white/45">
                {analyticalTools.map((tool, idx) => {
                  const isHovered = hoveredTool === tool.name;

                  return (
                    <div
                      key={tool.name}
                      onMouseEnter={() => setHoveredTool(tool.name)}
                      className="relative px-5 sm:px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 transition-colors duration-300 cursor-default"
                    >
                      {isHovered && (
                        <motion.div
                          layoutId="activeToolRow"
                          transition={{
                            type: "spring",
                            stiffness: 280,
                            damping: 30,
                          }}
                          className="absolute inset-0 bg-white border-l-2 border-[#A88B5B] pointer-events-none"
                        />
                      )}

                      <div className="relative z-10 flex items-center gap-4">
                        <span className="font-['JetBrains_Mono',monospace] text-[10px] font-bold text-[#A88B5B]">
                          0{idx + 1}
                        </span>
                        <span className="text-base sm:text-lg font-bold text-[#2F3F3B]">
                          {tool.name}
                        </span>
                      </div>

                      <span className="relative z-10 font-['JetBrains_Mono',monospace] text-[10px] uppercase tracking-wider text-[#4A5850]">
                        {tool.category}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Right (5 cols): Deep Emerald Languages & IELTS Credential Block */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="lg:col-span-5 flex flex-col"
          >
            <div className="flex items-center gap-3 mb-6">
              <Languages size={16} className="text-[#A88B5B]" strokeWidth={1.8} />
              <h3 className="font-['JetBrains_Mono',monospace] text-[11px] uppercase tracking-[0.25em] font-bold text-[#2F3F3B]">
                Languages &amp; Certification
              </h3>
            </div>

            <div className="flex-1 bg-[#2F3F3B] text-[#FAF9F5] p-7 sm:p-8 border-t-2 border-[#A88B5B] flex flex-col justify-between space-y-6">
              <div className="divide-y divide-[#BCC7B8]/20">
                {languageCredentials.map((item) => (
                  <div
                    key={item.language}
                    className="py-5 first:pt-0 last:pb-0 space-y-2"
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <h4 className="text-2xl font-['Cormorant_Garamond',serif] italic font-semibold text-[#FAF9F5]">
                        {item.language}
                      </h4>
                      <span className="font-['JetBrains_Mono',monospace] text-[10px] uppercase tracking-widest font-bold text-[#A88B5B]">
                        {item.level}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-[#BCC7B8]">
                      {item.certified && (
                        <Award
                          size={14}
                          className="text-[#A88B5B] flex-shrink-0"
                        />
                      )}
                      <span>{item.note}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-[#BCC7B8]/20 flex items-center justify-between font-['JetBrains_Mono',monospace] text-[9px] uppercase tracking-[0.22em] text-[#BCC7B8]/75">
                <span>Bilingual Instruction</span>
                <span className="text-[#A88B5B] font-bold">AR • EN</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Skills;