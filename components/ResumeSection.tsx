"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Briefcase, Download, MapPin } from "lucide-react";

const education = [
  {
    degree: "Bachelor in Computer Science & IT",
    period: "2018 — Present",
    institution: "Prithvi Narayan Campus, Pokhara",
    description:
      "Pursuing a Bachelor's in CS&IT — blending theory with hands-on development, specializing in web technologies and software engineering",
    isCurrent: true,
  },
  {
    degree: "10+2 Science",
    period: "2016 — 2018",
    institution: "Pokhara Higher Secondary School",
    description:
      "Studied Physics, Chemistry and Mathematics — built strong analytical thinking and problem-solving foundations",
    isCurrent: false,
  },
  {
    degree: "Schooling",
    period: "2003 — 2016",
    institution: "Morning Star Secondary School",
    description:
      "Early foundation in learning, discipline and curiosity that drives growth today",
    isCurrent: false,
  },
];

const experience = [
  {
    role: "Project Manager",
    period: "2022 — Present",
    company: "Websoft Technology Nepal Pvt. Ltd.",
    description:
      "Managing complex projects end-to-end — distributing resources, aligning teams, establishing collaborative environments and delivering results on schedule",
    isCurrent: true,
  },
  {
    role: "Full Stack Developer",
    period: "2019 — 2022",
    company: "Websoft Technology Nepal Pvt. Ltd.",
    description:
      "Led end-to-end development of web applications, handling both frontend and backend. Ensured top-notch quality, performance and design accuracy",
    isCurrent: false,
  },
  {
    role: "Freelance Developer",
    period: "2021 — Present",
    company: "Remote / Independent",
    description:
      "Building custom web solutions for clients globally — specializing in React, Next.js and Node.js full stack applications",
    isCurrent: true,
  },
];

function FadeInWhenVisible({
  children,
  direction = "up",
}: {
  children: React.ReactNode;
  direction?: "up" | "left" | "right";
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const initial = {
    up: { opacity: 0, y: 30, x: 0 },
    left: { opacity: 0, x: -30, y: 0 },
    right: { opacity: 0, x: 30, y: 0 },
  }[direction];

  return (
    <motion.div
      ref={ref}
      initial={initial}
      animate={isInView ? { opacity: 1, y: 0, x: 0 } : initial}
      transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {children}
    </motion.div>
  );
}

// ─── Timeline Column ──────────────────────────────────────────────────────────
function TimelineColumn({
  items,
  accent,
}: {
  items: {
    title: string;
    period: string;
    sub: string;
    description: string;
    isCurrent: boolean;
  }[];
  accent: "teal" | "purple";
}) {
  const isTeal = accent === "teal";
  const dotColor = isTeal ? "#2dd4bf" : "#a78bfa";
  const dotGlow = isTeal
    ? "0 0 0 4px rgba(45,212,191,0.15), 0 0 16px rgba(45,212,191,0.35)"
    : "0 0 0 4px rgba(167,139,250,0.15), 0 0 16px rgba(167,139,250,0.35)";
  const lineGradient = isTeal
    ? "linear-gradient(to bottom, rgba(45,212,191,0.5), rgba(45,212,191,0.15), rgba(255,255,255,0.04))"
    : "linear-gradient(to bottom, rgba(167,139,250,0.5), rgba(167,139,250,0.15), rgba(255,255,255,0.04))";
  const badgeBg = isTeal ? "rgba(45,212,191,0.08)" : "rgba(167,139,250,0.08)";
  const badgeBorder = isTeal ? "rgba(45,212,191,0.25)" : "rgba(167,139,250,0.25)";
  const badgeText = isTeal ? "#2dd4bf" : "#c4b5fd";
  const subText = isTeal ? "#2dd4bf" : "#c4b5fd";

  return (
    /* Outer container — relative so the vertical line can stretch full height */
    <div className="relative">
      {/* Vertical line — sits behind cards, spans from top-dot to bottom */}
      <div
        className="absolute top-0 bottom-0 w-0.5"
        style={{ left: "19px", background: lineGradient }}
      />

      <div className="flex flex-col gap-5">
        {items.map((item, index) => (
          <motion.div
            key={index}
            className="relative"
            style={{ paddingLeft: "52px" }} /* ← fixed left indent for all content */
            initial={{ opacity: 0, x: isTeal ? -20 : 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15, duration: 0.5 }}
          >
            {/* Timeline dot — centred on the vertical line at left:19px, width:16px → left:11px */}
            <div
              className="absolute"
              style={{
                left: "11px",
                top: "22px",
                width: "16px",
                height: "16px",
                borderRadius: "50%",
                backgroundColor: dotColor,
                boxShadow: dotGlow,
                zIndex: 10,
              }}
            />

            {/* Card */}
            <div
              className="rounded-2xl p-5 transition-all duration-300 hover:translate-x-1"
              style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.07)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.background =
                  "rgba(255,255,255,0.04)";
                (e.currentTarget as HTMLDivElement).style.borderColor =
                  "rgba(255,255,255,0.12)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.background =
                  "rgba(255,255,255,0.02)";
                (e.currentTarget as HTMLDivElement).style.borderColor =
                  "rgba(255,255,255,0.07)";
              }}
            >
              {/* Title row */}
              <div className="flex items-start justify-between gap-4 mb-2">
                <h4
                  className="font-semibold text-white leading-snug"
                  style={{ fontSize: "16px" }}
                >
                  {item.title}
                </h4>
                {/* Date badge — nowrap + shrink-0 prevents truncation */}
                <span
                  className="shrink-0 rounded-full px-3 py-1 text-xs font-medium"
                  style={{
                    whiteSpace: "nowrap",
                    background: badgeBg,
                    border: `1px solid ${badgeBorder}`,
                    color: badgeText,
                  }}
                >
                  {item.period}
                </span>
              </div>

              {/* Current badge */}
              {item.isCurrent && (
                <div
                  className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 mb-2.5 uppercase tracking-wider font-bold"
                  style={{
                    fontSize: "10px",
                    background: "rgba(74,222,128,0.1)",
                    border: "1px solid rgba(74,222,128,0.25)",
                    color: "#4ade80",
                  }}
                >
                  <span
                    className="animate-pulse rounded-full"
                    style={{
                      width: "6px",
                      height: "6px",
                      background: "#4ade80",
                      flexShrink: 0,
                    }}
                  />
                  Current
                </div>
              )}

              {/* Institution / Company */}
              <div
                className="flex items-center gap-1.5 mb-3"
                style={{ fontSize: "13px", color: subText }}
              >
                <MapPin size={12} strokeWidth={2} style={{ flexShrink: 0 }} />
                <span>{item.sub}</span>
              </div>

              {/* Description */}
              <p
                className="leading-relaxed"
                style={{ fontSize: "14px", color: "rgba(255,255,255,0.55)" }}
              >
                {item.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function ResumeSection() {
  const educationItems = education.map((e) => ({
    title: e.degree,
    period: e.period,
    sub: e.institution,
    description: e.description,
    isCurrent: e.isCurrent,
  }));

  const experienceItems = experience.map((e) => ({
    title: e.role,
    period: e.period,
    sub: e.company,
    description: e.description,
    isCurrent: e.isCurrent,
  }));

  return (
    <section
      id="resume"
      className="relative bg-[#050810] overflow-visible"
      style={{ padding: "80px 80px 100px" }}
    >
      {/* Atmospheric background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            radial-gradient(circle, rgba(255,255,255,0.03) 1px, transparent 1px),
            radial-gradient(ellipse 900px 700px at 15% 85%, rgba(20,184,166,0.07), transparent),
            radial-gradient(ellipse 700px 900px at 85% 15%, rgba(168,85,247,0.07), transparent)
          `,
          backgroundSize: "28px 28px, 100% 100%, 100% 100%",
        }}
      />

      <div className="relative z-10 max-w-[1400px] mx-auto">
        {/* ── Section Header ── */}
        <FadeInWhenVisible>
          <div className="text-center mb-16">
            <div
              className="inline-block uppercase font-semibold rounded-full px-4 py-1 mb-6"
              style={{
                fontSize: "11px",
                letterSpacing: "0.2em",
                color: "#2dd4bf",
                background: "rgba(45,212,191,0.08)",
                border: "1px solid rgba(45,212,191,0.2)",
              }}
            >
              // 03 RESUME
            </div>
            <h2 className="mb-4" style={{ fontSize: "48px", lineHeight: 1.1 }}>
              <span style={{ color: "white", fontWeight: 300 }}>My </span>
              <span
                style={{
                  fontWeight: 800,
                  background: "linear-gradient(90deg, #2dd4bf, #67e8f9)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Resume
              </span>
            </h2>
            <p style={{ fontSize: "15px", color: "rgba(255,255,255,0.55)" }}>
              My professional journey, education and experience
            </p>
            {/* Decorative rule */}
            <div className="flex items-center justify-center gap-3 mt-6">
              <div
                style={{
                  width: "64px",
                  height: "1px",
                  background:
                    "linear-gradient(to right, transparent, rgba(45,212,191,0.5))",
                }}
              />
              <div
                style={{
                  width: "8px",
                  height: "8px",
                  borderRadius: "50%",
                  background: "#2dd4bf",
                }}
              />
              <div
                style={{
                  width: "64px",
                  height: "1px",
                  background:
                    "linear-gradient(to left, transparent, rgba(45,212,191,0.5))",
                }}
              />
            </div>
          </div>
        </FadeInWhenVisible>

        {/* ── Two Column Grid ── */}
        <div
          className="grid grid-cols-1 lg:grid-cols-2"
          style={{ gap: "64px", marginBottom: "48px" }}
        >
          {/* Education */}
          <FadeInWhenVisible direction="left">
            <div>
              {/* Column header */}
              <div
                className="flex items-center gap-3 mb-8"
                style={{
                  paddingLeft: "14px",
                  borderLeft: "2px solid #2dd4bf",
                }}
              >
                <div
                  className="flex items-center justify-center rounded-full"
                  style={{
                    width: "36px",
                    height: "36px",
                    background: "rgba(45,212,191,0.1)",
                    flexShrink: 0,
                  }}
                >
                  <GraduationCap size={18} strokeWidth={2} color="#2dd4bf" />
                </div>
                <div>
                  <h3
                    className="font-semibold text-white"
                    style={{ fontSize: "20px" }}
                  >
                    Education
                  </h3>
                  <p
                    style={{
                      fontSize: "11px",
                      color: "rgba(255,255,255,0.35)",
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                    }}
                  >
                    Academic Background
                  </p>
                </div>
              </div>

              <TimelineColumn items={educationItems} accent="teal" />
            </div>
          </FadeInWhenVisible>

          {/* Experience */}
          <FadeInWhenVisible direction="right">
            <div>
              {/* Column header */}
              <div
                className="flex items-center gap-3 mb-8"
                style={{
                  paddingLeft: "14px",
                  borderLeft: "2px solid #a78bfa",
                }}
              >
                <div
                  className="flex items-center justify-center rounded-full"
                  style={{
                    width: "36px",
                    height: "36px",
                    background: "rgba(167,139,250,0.1)",
                    flexShrink: 0,
                  }}
                >
                  <Briefcase size={18} strokeWidth={2} color="#a78bfa" />
                </div>
                <div>
                  <h3
                    className="font-semibold text-white"
                    style={{ fontSize: "20px" }}
                  >
                    Experience
                  </h3>
                  <p
                    style={{
                      fontSize: "11px",
                      color: "rgba(255,255,255,0.35)",
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                    }}
                  >
                    Professional Journey
                  </p>
                </div>
              </div>

              <TimelineColumn items={experienceItems} accent="purple" />
            </div>
          </FadeInWhenVisible>
        </div>

        {/* ── Download CTA Banner ── */}
        <FadeInWhenVisible>
          <div
            className="flex items-center justify-between gap-8 rounded-2xl"
            style={{
              padding: "28px 40px",
              background: "rgba(255,255,255,0.02)",
              border: "1px solid rgba(255,255,255,0.07)",
              flexWrap: "wrap",
            }}
          >
            <div className="flex items-center gap-5">
              <div
                className="flex items-center justify-center rounded-xl"
                style={{
                  width: "52px",
                  height: "52px",
                  background:
                    "linear-gradient(135deg, rgba(45,212,191,0.2), rgba(103,232,249,0.2))",
                  border: "1px solid rgba(45,212,191,0.3)",
                  flexShrink: 0,
                }}
              >
                <Download size={22} strokeWidth={2} color="#2dd4bf" />
              </div>
              <div>
                <h3
                  className="font-semibold text-white"
                  style={{ fontSize: "17px" }}
                >
                  Want the full picture?
                </h3>
                <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.5)" }}>
                  Download my complete CV with all details and references
                </p>
              </div>
            </div>

            <a
              href="#"
              className="inline-flex items-center gap-2.5 rounded-xl font-bold transition-all duration-300 hover:scale-105"
              style={{
                padding: "13px 28px",
                background: "linear-gradient(135deg, #2dd4bf, #67e8f9)",
                color: "#050810",
                fontSize: "15px",
                flexShrink: 0,
                boxShadow: "0 4px 20px rgba(45,212,191,0.25)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.boxShadow =
                  "0 8px 30px rgba(45,212,191,0.4)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.boxShadow =
                  "0 4px 20px rgba(45,212,191,0.25)";
              }}
            >
              <Download size={17} strokeWidth={2.5} />
              Download CV
            </a>
          </div>
        </FadeInWhenVisible>
      </div>
    </section>
  );
}