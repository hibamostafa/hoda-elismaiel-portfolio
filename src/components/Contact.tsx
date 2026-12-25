import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Linkedin, ArrowUpRight } from "lucide-react";

const Contact = () => {
  const contactInfo = [
    {
      icon: Mail,
      label: "Digital Correspondence",
      value: "hoda.elissmail@gmail.com",
      href: "mailto:hoda.elissmail@gmail.com",
    },
    {
      icon: Phone,
      label: "Direct Line",
      value: "+961 71 651 831",
      href: "tel:+96171651831",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "South Lebanon",
      href: null,
    },
  ];

  return (
    <section
      id="contact"
      className="py-24 lg:py-32 bg-[#FAF9F5] border-t border-[#BCC7B8]/50 text-[#2F3F3B] font-['Plus_Jakarta_Sans',sans-serif]"
    >
      <div className="container max-w-6xl mx-auto px-6 lg:px-12">
        
        {/* Clean Minimal Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-16 max-w-2xl"
        >
          <p className="font-['JetBrains_Mono',monospace] text-[10px] uppercase tracking-[0.3em] text-[#A88B5B] font-bold mb-3">
            05 / Inquire
          </p>
          <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight text-[#2F3F3B] leading-[1.08]">
            Start a{" "}
            <span className="font-['Cormorant_Garamond',serif] italic font-semibold text-[#A88B5B] text-[1.12em]">
              Conversation
            </span>
          </h2>
          <p className="mt-5 text-[#4A5850] font-light text-sm md:text-base leading-relaxed">
            Open to K–12 school partnerships, youth financial literacy
            workshops, academic instruction, and economic research
            collaborations.
          </p>
        </motion.div>

        {/* Contact Method Ledger (Clean 3-Column Ruled Grid) */}
        <div className="grid md:grid-cols-3 border-t border-b border-[#BCC7B8]/70 divide-y md:divide-y-0 md:divide-x divide-[#BCC7B8]/70 mb-14">
          {contactInfo.map((info, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="py-8 md:px-8 first:md:pl-0 last:md:pr-0 flex flex-col justify-between gap-3"
            >
              <div className="flex items-center gap-2.5 font-['JetBrains_Mono',monospace] text-[10px] uppercase tracking-[0.22em] text-[#A88B5B] font-bold">
                <info.icon size={14} strokeWidth={1.8} />
                <span>{info.label}</span>
              </div>

              {info.href ? (
                <a
                  href={info.href}
                  className="text-base sm:text-lg font-semibold text-[#2F3F3B] hover:text-[#A88B5B] transition-colors underline-offset-4 hover:underline break-words"
                >
                  {info.value}
                </a>
              ) : (
                <p className="text-base sm:text-lg font-semibold text-[#2F3F3B]">
                  {info.value}
                </p>
              )}
            </motion.div>
          ))}
        </div>

        {/* Light Mode Partnership CTA Block */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="bg-white/85 border border-[#BCC7B8]/70 border-t-2 border-t-[#A88B5B] p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8"
        >
          <div className="space-y-2.5 max-w-xl">
            <p className="font-['JetBrains_Mono',monospace] text-[10px] uppercase tracking-[0.25em] text-[#A88B5B] font-bold">
              The Young Investor Venture &amp; Advisory
            </p>
            <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#2F3F3B] leading-snug">
              Bringing financial literacy to{" "}
              <span className="font-['Cormorant_Garamond',serif] italic font-semibold text-[#A88B5B] text-[1.12em]">
                your institution?
              </span>
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-3.5">
            <Button
              asChild
              className="group h-12 px-7 rounded-xl bg-[#2F3F3B] text-[#FAF9F5] hover:bg-[#A88B5B] hover:text-white transition-all duration-300 font-['JetBrains_Mono',monospace] text-[10px] font-bold uppercase tracking-[0.18em]"
            >
              <a
                href="https://wa.me/96171651831?s=t"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                Inquire Directly
                <ArrowUpRight
                  size={15}
                  className="text-[#A88B5B] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                />
              </a>
            </Button>

            <Button
              asChild
              className="group h-12 px-7 rounded-xl bg-[#FAF9F5] text-[#2F3F3B] border border-[#A88B5B]/60 hover:bg-[#2F3F3B] hover:text-[#FAF9F5] hover:border-[#2F3F3B] transition-all duration-300 font-['JetBrains_Mono',monospace] text-[10px] font-bold uppercase tracking-[0.18em]"
            >
              <a
                href="https://www.linkedin.com/in/hoda-ismail-"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <Linkedin size={14} className="text-[#A88B5B]" />
                LinkedIn
              </a>
            </Button>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Contact;