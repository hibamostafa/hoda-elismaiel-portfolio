import React from "react";
import { motion } from "framer-motion";

const degrees = [
  {
    period: "Oct 2022 — Jul 2024",
    degree: "Professional Master's Degree in Economics",
    concentration: "Concentration: Financial & Banking Economics",
    institution: "Lebanese University (Hadath) • Beirut, Lebanon",
    researchLabel: "Master's Thesis",
    researchTitle: '"Artificial Intelligence and Circular Economy"',
    honor:
      "Grade: 17/20 (Distinction) · Ranked 1st among entrance exam exempted candidates",
  },
  {
    period: "Sep 2019 — Jul 2022",
    degree: "Bachelor's Degree in Economics",
    concentration: "Faculty of Economics and Business Administration",
    institution: "Lebanese University (Branch 5) • Nabatieh, Lebanon",
    researchLabel: "Graduation Project",
    researchTitle: '"Classification of the Best Countries in the World"',
    honor: "Grade: 90/100 (Distinction)",
  },
];

const certifications = [
  {
    date: "Apr 2023",
    title: "Personal & Family Financial Planning",
    issuer: "University of Florida (via Coursera)",
    focus: "Budgeting & investment management.",
  },
  {
    date: "Apr 2024",
    title: "Financial Markets",
    issuer: "Yale University (via Coursera)",
    focus: "Financial infrastructure & risk management.",
  },
  {
    date: "Nov 2022",
    title: "Foundations of Project Management",
    issuer: "Google (via Coursera)",
    focus: "Scope, planning & project execution.",
  },
  {
    date: "Aug 2022",
    title: "Campus for Youth Program",
    issuer: "Ithraa & UNIFIL",
    focus: "Youth leadership, peacebuilding & community outreach.",
  },
];

const Education = () => {
  return (
    <section
      id="education"
      className="py-24 lg:py-32 bg-[#FAF9F5] text-[#2F3F3B] font-['Plus_Jakarta_Sans',sans-serif]"
    >
      <div className="container max-w-6xl mx-auto px-6 lg:px-12">
        
        {/* Clean Minimal Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="font-['JetBrains_Mono',monospace] text-[10px] uppercase tracking-[0.3em] text-[#A88B5B] font-bold mb-3">
            04 / Education
          </p>
          <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight text-[#2F3F3B]">
            Academic{" "}
            <span className="font-['Cormorant_Garamond',serif] italic font-semibold text-[#A88B5B] text-[1.12em]">
              Foundation
            </span>
          </h2>
        </motion.div>

        {/* 1. UNIVERSITY DEGREES (Open 2-Column Layout) */}
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 pt-10 border-t border-[#BCC7B8]/70 mb-20">
          {degrees.map((deg, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="space-y-5"
            >
              <div className="space-y-2">
                <p className="font-['JetBrains_Mono',monospace] text-[10px] uppercase tracking-[0.2em] font-bold text-[#A88B5B]">
                  {deg.period}
                </p>
                <h3 className="text-2xl font-semibold text-[#2F3F3B] leading-snug">
                  {deg.degree}
                </h3>
                <p className="text-sm text-[#2F3F3B]/85 font-medium">
                  {deg.concentration}
                </p>
                <p className="text-sm text-[#4A5850] font-light">
                  {deg.institution}
                </p>
              </div>

              {/* Clean Thesis / Project Note */}
              <div className="border-l-2 border-[#A88B5B]/70 pl-4 space-y-1.5 pt-0.5">
                <p className="text-sm text-[#2F3F3B]">
                  <span className="text-[#A88B5B] font-semibold">
                    {deg.researchLabel}:
                  </span>{" "}
                  {deg.researchTitle}
                </p>
                <p className="text-xs text-[#4A5850] font-light leading-relaxed">
                  {deg.honor}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* 2. CERTIFICATIONS & PROFESSIONAL COURSES (Simple Ruled List) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-['JetBrains_Mono',monospace] text-[10px] uppercase tracking-[0.25em] text-[#A88B5B] font-bold mb-6">
            Certifications &amp; Professional Courses
          </p>

          <div className="border-t border-b border-[#BCC7B8]/70 divide-y divide-[#BCC7B8]/50">
            {certifications.map((cert, idx) => (
              <div
                key={idx}
                className="py-5 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline hover:bg-white/75 transition-colors px-3 -mx-3 rounded-lg"
              >
                <span className="md:col-span-2 font-['JetBrains_Mono',monospace] text-[11px] font-semibold text-[#A88B5B]">
                  {cert.date}
                </span>

                <div className="md:col-span-6">
                  <h4 className="text-base font-semibold text-[#2F3F3B]">
                    {cert.title}
                  </h4>
                  <p className="text-xs text-[#4A5850]/85 mt-0.5">
                    {cert.issuer}
                  </p>
                </div>

                <p className="md:col-span-4 text-sm text-[#4A5850] font-light">
                  {cert.focus}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Education;