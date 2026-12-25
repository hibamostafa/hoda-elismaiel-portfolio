import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
} from "framer-motion";
import type { Variants } from "framer-motion";
import {
  FileDown,
  Linkedin,
  FileText,
  DollarSign,
} from "lucide-react";
import { Button } from "@/components/ui/button";

// Assets
import cvFile from "@/assets/hodacv.pdf";
import profileImg from "@/assets/Profile.png";
import reference from "@/assets/Reference.pdf";

const tickerItems = [
  "THE YOUNG INVESTOR INITIATIVE",
  "SCHOOL FINANCIAL LITERACY",
  "FROM POCKET MONEY TO PORTFOLIO",
  "COMPOUNDING YOUNG FUTURES",
  "SMART SAVING & INVESTING",
  "NEXT GEN WEALTH HABITS",
  "ECONOMICS FOR YOUNG MINDS",
];

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Scroll Parallax
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  const scrollY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const springScrollY = useSpring(scrollY, { stiffness: 100, damping: 30 });

  // Interactive Mouse Parallax (subtle 3D separation between portrait & backdrop)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothMouseX = useSpring(mouseX, { stiffness: 60, damping: 20 });
  const smoothMouseY = useSpring(mouseY, { stiffness: 60, damping: 20 });

  const portraitX = useTransform(smoothMouseX, [-0.5, 0.5], [-10, 10]);
  const portraitY = useTransform(smoothMouseY, [-0.5, 0.5], [-8, 8]);
  const backdropX = useTransform(smoothMouseX, [-0.5, 0.5], [16, -16]);
  const backdropY = useTransform(smoothMouseY, [-0.5, 0.5], [12, -12]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const reveal: Variants = {
    hidden: { y: 24, opacity: 0 },
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.85,
        delay: 0.1 * i,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
  };

  // Unified button styling
  const unifiedBtnClass =
    "group h-12 px-6 rounded-xl bg-[#2F3F3B] text-[#FAF9F5] border border-[#A88B5B]/45 hover:bg-[#A88B5B] hover:text-white hover:border-[#A88B5B] transition-all duration-300 font-['JetBrains_Mono',monospace] text-[10px] font-bold uppercase tracking-[0.18em] flex-1 min-w-[140px] shadow-md shadow-[#2F3F3B]/15";

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-[100dvh] w-full flex flex-col justify-between overflow-hidden bg-[#FAF9F5] pt-28 lg:pt-24 font-['Plus_Jakarta_Sans',sans-serif]"
    >
      {/* 1. ANIMATED FINANCIAL BACKGROUND */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Crisp Architectural Ledger Grid */}
        <div className="absolute inset-0 opacity-[0.07] bg-[linear-gradient(to_right,#2F3F3B_1px,transparent_1px),linear-gradient(to_bottom,#2F3F3B_1px,transparent_1px)] bg-[size:64px_64px]" />

        {/* Emerald & Gold Soft Ambient Depth */}
        <motion.div
          animate={{ scale: [1, 1.08, 1], opacity: [0.35, 0.55, 0.35] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-24 -right-24 w-[55vw] h-[55vw] bg-gradient-to-bl from-[#BCC7B8]/45 via-[#A88B5B]/15 to-transparent blur-[110px] rounded-full"
        />
        <div className="absolute bottom-0 -left-24 w-[45vw] h-[45vw] bg-gradient-to-tr from-[#4A5850]/15 via-[#BCC7B8]/20 to-transparent blur-[100px] rounded-full" />

        {/* Animated Rising Compounding Growth Curve SVG */}
        <svg
          viewBox="0 0 1440 520"
          fill="none"
          preserveAspectRatio="none"
          className="absolute bottom-10 left-0 w-full h-[55%] opacity-50"
        >
          <defs>
            <linearGradient id="emeraldArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#BCC7B8" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#FAF9F5" stopOpacity="0" />
            </linearGradient>
          </defs>

          <motion.path
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.8, delay: 0.4 }}
            d="M0 440 C 180 430, 260 360, 420 375 C 580 390, 660 270, 840 285 C 1020 300, 1140 150, 1440 90 L 1440 520 L 0 520 Z"
            fill="url(#emeraldArea)"
          />

          <motion.path
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.35 }}
            transition={{ duration: 2.6, ease: "easeInOut" }}
            d="M0 470 C 200 450, 320 400, 490 410 C 680 420, 780 310, 960 320 C 1140 330, 1260 200, 1440 155"
            stroke="#4A5850"
            strokeWidth="1.5"
            strokeDasharray="6 6"
          />

          <motion.path
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.75 }}
            transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
            d="M0 440 C 180 430, 260 360, 420 375 C 580 390, 660 270, 840 285 C 1020 300, 1140 150, 1440 90"
            stroke="#A88B5B"
            strokeWidth="2.2"
          />
        </svg>
      </div>

      {/* 2. MAIN HERO CONTENT */}
      <div className="container relative z-10 mx-auto px-6 lg:px-16 my-auto py-8 lg:py-12">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          
          {/* LEFT SIDE: Titles, Mission & Unified Buttons */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            <div className="space-y-8 max-w-xl">
              {/* Editorial Headline */}
              <motion.h1
                custom={1}
                variants={reveal}
                initial="hidden"
                animate="visible"
                className="text-5xl sm:text-6xl lg:text-[4.5rem] font-semibold tracking-tight text-[#2F3F3B] leading-[1.03]"
              >
                From Classrooms <br />
                to{" "}
                <span className="font-['Cormorant_Garamond',serif] italic font-semibold text-[#A88B5B] text-[1.12em]">
                  Capital
                </span>
              </motion.h1>

              {/* Mission-Focused Bio */}
              <motion.div
                custom={2}
                variants={reveal}
                initial="hidden"
                animate="visible"
                className="space-y-6"
              >
                <p className="text-base md:text-lg text-[#4A5850] font-normal leading-relaxed max-w-lg">
                  <span className="font-bold text-[#2F3F3B]">Hoda Elismaiel</span>{" "}
                  is an economist (MSc in Financial &amp; Banking Economics) and
                  investment educator leading The Young Investor venture,
                  equipping K–12 students and schools with{" "}
                  <span className="text-[#2F3F3B] font-medium underline decoration-[#A88B5B]/60 underline-offset-4">
                    practical budgeting, financial literacy, and early investing habits
                  </span>
                  .
                </p>

                {/* Crisp Financial Ledger Stats */}
                <div className="grid grid-cols-3 gap-4 sm:gap-8 pt-5 border-t border-[#BCC7B8]/70 max-w-md">
                  {[
                    { label: "Location", value: "Lebanon" },
                    { label: "Audience", value: "Schools & Youth" },
                    { label: "Focus", value: "Investment Education" },
                  ].map((item, i) => (
                    <div key={i}>
                      <p className="font-['JetBrains_Mono',monospace] text-[9px] uppercase tracking-widest text-[#4A5850]/80 mb-1">
                        {item.label}
                      </p>
                      <p className="text-xs sm:text-sm font-bold text-[#2F3F3B]">
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* UNIFIED CTA BUTTONS (pb-14 adds clear gap above ticker on mobile/tablet) */}
              <motion.div
                custom={3}
                variants={reveal}
                initial="hidden"
                animate="visible"
                className="flex flex-wrap sm:flex-nowrap items-center gap-4 sm:gap-3.5 pt-2 pb-14 lg:pb-0"
              >
                <Button asChild className={unifiedBtnClass}>
                  <a
                    href="https://www.linkedin.com/in/hoda-ismail-"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2"
                  >
                    <Linkedin
                      size={14}
                      className="text-[#A88B5B] group-hover:text-white transition-colors duration-300"
                    />
                    LinkedIn
                  </a>
                </Button>

                <Button asChild className={unifiedBtnClass}>
                  <a
                    href={cvFile}
                    download
                    className="flex items-center justify-center gap-2"
                  >
                    <FileDown
                      size={14}
                      className="text-[#A88B5B] group-hover:text-white group-hover:translate-y-0.5 transition-all duration-300"
                    />
                    Resume
                  </a>
                </Button>

                <Button asChild className={unifiedBtnClass}>
                  <a
                    href={reference}
                    download="References_Hoda_Elismaiel.pdf"
                    className="flex items-center justify-center gap-2"
                  >
                    <FileText
                      size={14}
                      className="text-[#A88B5B] group-hover:text-white transition-colors duration-300"
                    />
                    References
                  </a>
                </Button>
              </motion.div>
            </div>
          </div>

          {/* RIGHT SIDE: Cutout Portrait with Circular Emerald Backdrop & Gold Dashed Ring Border */}
          <div className="lg:col-span-5 order-1 lg:order-2 relative flex justify-center items-center min-h-[380px] sm:min-h-[460px] lg:top-[10px] lg:left-[0px]">
            
            {/* Emerald Circle + Animated Gold Dashed Ring Border (Locked Concentrically) */}
            <motion.div
              style={{ x: backdropX, y: backdropY }}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="absolute flex items-center justify-center w-[78%] sm:w-[72%] lg:w-[86%] max-w-[410px] aspect-square pointer-events-none"
            >
              {/* 1. Animated Gold Dashed Ring Border (wraps snugly around emerald circle) */}
              <motion.svg
                animate={{ rotate: 360 }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                viewBox="0 0 400 400"
                className="absolute w-[108%] h-[108%]"
              >
                <circle
                  cx="200"
                  cy="200"
                  r="195"
                  fill="none"
                  stroke="#A88B5B"
                  strokeWidth="2"
                  strokeDasharray="10 10"
                  strokeLinecap="round"
                />
              </motion.svg>

              {/* 2. Subtle Outer Sage Counter-Rotating Ring */}
              <motion.svg
                animate={{ rotate: -360 }}
                transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                viewBox="0 0 400 400"
                className="absolute w-[116%] h-[116%] opacity-55"
              >
                <circle
                  cx="200"
                  cy="200"
                  r="197"
                  fill="none"
                  stroke="#BCC7B8"
                  strokeWidth="1"
                  strokeDasharray="24 12"
                />
              </motion.svg>

              {/* 3. Emerald Circular Background Behind Profile */}
              <div className="relative w-full h-full rounded-full bg-gradient-to-br from-[#2F3F3B] via-[#3A4B46] to-[#4A5850] shadow-2xl shadow-[#2F3F3B]/25 overflow-hidden border border-[#A88B5B]/40">
                <div className="absolute inset-3 rounded-full border border-[#A88B5B]/30 pointer-events-none" />
                <div className="absolute inset-0 opacity-15 bg-[linear-gradient(to_right,#BCC7B8_1px,transparent_1px),linear-gradient(to_bottom,#BCC7B8_1px,transparent_1px)] bg-[size:28px_28px]" />
              </div>
            </motion.div>

            {/* Cutout Portrait */}
            <motion.div
              style={{ y: springScrollY, x: portraitX }}
              className="relative z-10 w-full flex justify-center items-center"
            >
              <motion.img
                style={{ y: portraitY }}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: "easeOut" }}
                src={profileImg}
                alt="Hoda Elismaiel"
                className="w-[82%] sm:w-[76%] lg:w-[88%] max-w-[420px] object-contain drop-shadow-[0_24px_38px_rgba(47,63,59,0.38)]"
              />
            </motion.div>
          </div>
        </div>
      </div>

      {/* 3. LIVE FINANCIAL TICKER STRIP (Bottom Edge) */}
      <div className="relative z-20 w-full bg-[#2F3F3B] border-t border-[#A88B5B]/40 py-3 overflow-hidden">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          className="flex w-max items-center gap-10 whitespace-nowrap"
        >
          {[...tickerItems, ...tickerItems].map((item, idx) => (
            <div key={idx} className="flex items-center gap-10">
              <span className="font-['JetBrains_Mono',monospace] text-[10px] font-bold uppercase tracking-[0.25em] text-[#FAF9F5] flex items-center gap-2">
                <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#A88B5B]/20 text-[#A88B5B]">
                  <DollarSign size={10} strokeWidth={2.5} />
                </span>
                {item}
              </span>
              <span className="text-[#A88B5B]/60 text-xs">✦</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;