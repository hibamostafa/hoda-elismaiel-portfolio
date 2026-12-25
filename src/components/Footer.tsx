import React from "react";
import { Linkedin, Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-16 px-6 bg-[#FAF9F5] border-t border-[#BCC7B8]/70 text-[#2F3F3B] font-['Plus_Jakarta_Sans',sans-serif]">
      <div className="container max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-10">
          
          {/* Brand Signature & Location */}
          <div className="space-y-2 text-center lg:text-left">
            <div className="text-lg font-bold tracking-tight text-[#2F3F3B] uppercase">
              Hoda{" "}
              <span className="font-['Cormorant_Garamond',serif] italic font-semibold normal-case text-2xl text-[#A88B5B]">
                Elismaiel
              </span>
            </div>
            <p className="inline-flex items-center justify-center lg:justify-start gap-1.5 font-['JetBrains_Mono',monospace] text-[10px] tracking-[0.2em] text-[#4A5850] uppercase">
              <MapPin size={12} className="text-[#A88B5B]" />
              South Lebanon
            </p>
          </div>

          {/* Direct Contact Links */}
          <div className="flex flex-wrap items-center justify-center lg:justify-end gap-6 sm:gap-8">
            <a
              href="tel:+96171651831"
              className="group inline-flex items-center gap-2 text-xs sm:text-sm text-[#4A5850] hover:text-[#2F3F3B] transition-colors"
            >
              <Phone size={14} className="text-[#A88B5B]" />
              <span className="font-['JetBrains_Mono',monospace] text-[11px] tracking-wide">
                +961 71 651 831
              </span>
            </a>

            <a
              href="mailto:hoda.elissmail@gmail.com"
              className="group inline-flex items-center gap-2 text-xs sm:text-sm text-[#4A5850] hover:text-[#2F3F3B] transition-colors"
            >
              <Mail size={14} className="text-[#A88B5B]" />
              <span className="font-['JetBrains_Mono',monospace] text-[11px] tracking-wide">
                hoda.elissmail@gmail.com
              </span>
            </a>

            <a
              href="https://www.linkedin.com/in/hoda-ismail-"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#2F3F3B] text-[#FAF9F5] hover:bg-[#A88B5B] transition-colors duration-300 font-['JetBrains_Mono',monospace] text-[10px] font-bold uppercase tracking-[0.18em]"
            >
              <Linkedin size={13} className="text-[#A88B5B] group-hover:text-white transition-colors" />
              LinkedIn
              <ArrowUpRight size={13} className="opacity-70 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>
        </div>

        {/* Bottom Copyright & Venture Line */}
        <div className="mt-12 pt-6 border-t border-[#BCC7B8]/50 flex flex-col sm:flex-row items-center justify-between gap-4 font-['JetBrains_Mono',monospace] text-[10px] uppercase tracking-[0.2em] text-[#4A5850]/80">
          <p>© {currentYear} Hoda Elismaiel. All rights reserved.</p>
          <p className="text-[#A88B5B] font-semibold">
            The Young Investor Venture
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;