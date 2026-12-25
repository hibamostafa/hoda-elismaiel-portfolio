import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", `#${id}`);
      setIsMobileMenuOpen(false);
    }
  };

  const navItems = [
    { label: "Overview", id: "about" },
    { label: "Expertise", id: "skills" },
    { label: "Experience", id: "experience" },
    { label: "Education", id: "education" },
    { label: "Inquire", id: "contact" },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? "py-3" : "py-6"
      }`}
    >
      <div className="container mx-auto px-6">
        <div
          className={`transition-all duration-500 ${
            isMobileMenuOpen ? "rounded-[2rem]" : "rounded-full"
          } ${
            isScrolled || isMobileMenuOpen
              ? "bg-[#F5F4EE]/85 border border-[#BCC7B8]/50 shadow-sm backdrop-blur-xl"
              : "bg-transparent"
          }`}
        >
          <div className="flex items-center justify-between px-8 py-3">
            {/* Logo: Editorial & Authoritative */}
            <motion.button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="text-2xl tracking-tighter cursor-pointer flex items-center gap-1"
              whileHover={{ scale: 1.02 }}
            >
              <span className="text-xxl font-bold tracking-tighter text-[#2F3F3B]">
                                 Hoda Elismaiel
 {" "}
                <span className="font-serif italic font-normal text-[#2F3F3B]">
                </span>
              </span>
            </motion.button>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-10">
              {navItems.map((item, index) => (




<motion.a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(event) => {
                    event.preventDefault();
                    scrollToSection(item.id);
                  }}
                  className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#4A5850] hover:text-[#A88B5B] transition-colors relative group cursor-pointer"
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -2 }}
                  transition={{ delay: index * 0.1 + 0.3, duration: 0.35 }}
                >
                  {item.label}
                  {/* Golden Bronze Underline */}
                  <span className="absolute -bottom-1 left-1/2 w-0 h-[1px] bg-[#A88B5B] group-hover:w-full group-hover:left-0 transition-all duration-300" />
                </motion.a>
              ))}
            </div>

            {/* CTA Button: Dark Olive to Golden Bronze */}
            <div className="hidden md:block">
              <Button
                size="sm"
                className="bg-[#2F3F3B] text-[#F5F4EE] hover:bg-[#A88B5B] rounded-full px-8 text-[10px] font-bold uppercase tracking-widest transition-all duration-500 cursor-pointer"
                onClick={() => scrollToSection("contact")}
              >
                Let's Connect
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              aria-label="Toggle navigation menu"
              className="md:hidden text-[#2F3F3B] cursor-pointer"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

          {/* Mobile Menu: Warm Sage & Alabaster */}
          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                className="md:hidden border-t border-[#BCC7B8]/40 px-8 py-10 bg-[#F5F4EE]/95 backdrop-blur-2xl rounded-b-[2rem] shadow-2xl shadow-[#2F3F3B]/10"
              >
                <div className="flex flex-col gap-8 text-center">
                  {navItems.map((item, index) => (
                    <motion.a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={(event) => {
                        event.preventDefault();
                        scrollToSection(item.id);
                      }}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.07, duration: 0.25 }}
                      className="text-[11px] uppercase tracking-[0.3em] font-black text-[#4A5850] hover:text-[#A88B5B] transition-colors cursor-pointer"
                    >
                      {item.label}
                    </motion.a>
                  ))}
                  <Button
                    size="lg"
                    className="w-full bg-[#2F3F3B] hover:bg-[#A88B5B] text-[#F5F4EE] rounded-full text-[10px] font-bold uppercase tracking-[0.2em] mt-4 shadow-xl transition-all duration-500"
                    onClick={() => scrollToSection("contact")}
                  >
                    Start Conversation
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navigation;