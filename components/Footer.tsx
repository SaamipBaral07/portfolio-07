"use client";

import { motion } from "framer-motion";

const footerLinks = {
  navigation: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
  ],
  more: [
    { label: "Services", href: "#services" },
    { label: "Resume", href: "#resume" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Contact", href: "#contact" },
  ],
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="relative bg-[#050810] pt-24 overflow-hidden border-t border-white/5 z-20">
      {/* Background glowing blob */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-48 bg-gradient-to-r from-[#2dd4bf] to-[#8b5cf6] opacity-[0.03] blur-[100px] pointer-events-none" />

      <div className="about-container relative">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 pb-16">
          
          {/* Brand & Intro (Takes up more space on wide screens) */}
          <div className="md:col-span-12 lg:col-span-6 flex flex-col items-start pr-0 lg:pr-12">
            <motion.a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleClick("#home");
              }}
              className="inline-block text-[32px] font-black tracking-tight mb-6 group"
              whileHover={{ scale: 1.02 }}
            >
              <span className="text-white group-hover:text-white/80 transition-colors">Suraj</span>{" "}
              <span 
                className="bg-clip-text text-transparent"
                style={{ backgroundImage: "linear-gradient(90deg, #2dd4bf, #67e8f9)" }}
              >
                Pandey
              </span>
            </motion.a>
            <p className="text-white/50 text-[15px] leading-[1.9] max-w-lg mb-12 relative">
              A passionate Full Stack Developer and IT Enthusiast engineering immersive digital experiences. Let's sculpt the future of the web together.
            </p>

            {/* Social Icons - Premium Glassmorphism styling */}
            <div className="flex gap-4">
              {/* GitHub */}
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-12 h-12 rounded-full bg-white/5 border border-white/10 text-white/60 hover:text-[#2dd4bf] hover:border-[#2dd4bf]/40 hover:bg-[#2dd4bf]/10 transition-all duration-300 hover:-translate-y-1"
                aria-label="GitHub"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
              </a>
              {/* LinkedIn */}
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-12 h-12 rounded-full bg-white/5 border border-white/10 text-white/60 hover:text-[#2dd4bf] hover:border-[#2dd4bf]/40 hover:bg-[#2dd4bf]/10 transition-all duration-300 hover:-translate-y-1"
                aria-label="LinkedIn"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
              {/* Twitter / X */}
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-12 h-12 rounded-full bg-white/5 border border-white/10 text-white/60 hover:text-[#2dd4bf] hover:border-[#2dd4bf]/40 hover:bg-[#2dd4bf]/10 transition-all duration-300 hover:-translate-y-1"
                aria-label="Twitter"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              {/* Email */}
              <a
                href="mailto:suraj@example.com"
                className="flex items-center justify-center w-12 h-12 rounded-full bg-white/5 border border-white/10 text-white/60 hover:text-[#2dd4bf] hover:border-[#2dd4bf]/40 hover:bg-[#2dd4bf]/10 transition-all duration-300 hover:-translate-y-1"
                aria-label="Email"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-6 lg:col-span-3 flex flex-col lg:items-start lg:pl-12">
            <h4 className="text-[13px] font-extrabold text-white tracking-[0.2em] uppercase mb-8">
              Navigation
            </h4>
            <ul className="flex flex-col gap-6">
              {footerLinks.navigation.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleClick(link.href);
                    }}
                    className="text-[15px] font-medium text-white/50 hover:text-[#2dd4bf] transition-colors inline-block"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* More Links */}
          <div className="md:col-span-6 lg:col-span-3 flex flex-col lg:items-start lg:pl-4">
            <h4 className="text-[13px] font-extrabold text-white tracking-[0.2em] uppercase mb-8">
              More
            </h4>
            <ul className="flex flex-col gap-6">
              {footerLinks.more.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleClick(link.href);
                    }}
                    className="text-[15px] font-medium text-white/50 hover:text-[#2dd4bf] transition-colors inline-block"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Absolute Bottom Strip */}
      <div className="w-full bg-[#020408] py-6 border-t border-white/5 mt-16 mt-auto">
        <div className="about-container flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[13px] font-medium text-white/40 tracking-wide text-center md:text-left">
            © {currentYear} Suraj Pandey. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-[13px] font-medium text-white/40 tracking-wide">
            <span>Developed by</span>
            <motion.span 
              className="text-pink-500 inline-block"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              ♥
            </motion.span>
            <span className="text-white/80 font-bold">Samip Baral</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
