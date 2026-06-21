"use client";

import { Code2, Layers, Zap } from "lucide-react";
import FadeUp from "./FadeUp";
import SectionLabel from "./SectionLabel";
import { personalInfo } from "../data/portfolio";

const highlights = [
  {
    icon: <Code2 size={20} />,
    title: "Full-Stack Capable",
    desc: "From pixel-perfect UIs to REST APIs and databases — comfortable across the whole stack.",
  },
  {
    icon: <Layers size={20} />,
    title: "MERN Specialist",
    desc: "Built production-ready apps with MongoDB, Express, React, and Node.js from scratch.",
  },
  {
    icon: <Zap size={20} />,
    title: "AI-Integrated",
    desc: "Shipped projects with Google Generative AI, LangChain, and real-time streaming.",
  },
];

const stats = [
  { value: "3+", label: "Projects shipped" },
  { value: "8.1", label: "CGPA" },
  { value: "10+", label: "APIs built" },
  { value: "2023", label: "Started coding" },
];

export default function About() {
  return (
    <section
      id="about"
      style={{
        padding: "100px 24px",
        maxWidth: "1100px",
        margin: "0 auto",
      }}
    >
      <FadeUp>
        <SectionLabel label="About Me" />
      </FadeUp>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "64px",
          marginTop: "40px",
          alignItems: "start",
        }}
        className="about-grid"
      >
        {/* Left: Bio */}
        <div>
          <FadeUp delay={0.1}>
            <h2
              style={{
                fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)",
                fontWeight: 700,
                lineHeight: 1.2,
                letterSpacing: "-0.03em",
                color: "var(--text-primary)",
                marginBottom: "20px",
              }}
            >
              A developer who cares about{" "}
              <span style={{ color: "var(--accent)" }}>the details.</span>
            </h2>
          </FadeUp>

          <FadeUp delay={0.2}>
            <p
              style={{
                color: "var(--text-secondary)",
                lineHeight: 1.75,
                fontSize: "1rem",
                marginBottom: "20px",
              }}
            >
              {personalInfo.summary}
            </p>
          </FadeUp>

          <FadeUp delay={0.3}>
            <p
              style={{
                color: "var(--text-secondary)",
                lineHeight: 1.75,
                fontSize: "1rem",
                marginBottom: "32px",
              }}
            >
              Currently pursuing a B.Tech in Computer Science at Shri Ram Institute
              of Information Technology (2023–2027, CGPA 8.1). When I&apos;m not building
              things, I&apos;m exploring AI tooling and pushing the limits of what a
              browser can do.
            </p>
          </FadeUp>

          {/* Stats */}
          <FadeUp delay={0.4}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4, 1fr)",
                gap: "16px",
              }}
              className="stats-grid"
            >
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  style={{
                    padding: "16px",
                    borderRadius: "var(--radius-sm)",
                    border: "1px solid var(--border)",
                    background: "var(--bg-card)",
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      fontSize: "1.5rem",
                      fontWeight: 700,
                      color: "var(--accent)",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {stat.value}
                  </div>
                  <div
                    style={{
                      fontSize: "0.72rem",
                      color: "var(--text-muted)",
                      marginTop: "4px",
                      fontWeight: 500,
                    }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>

        {/* Right: Highlights */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {highlights.map((item, i) => (
            <FadeUp key={item.title} delay={0.2 + i * 0.1}>
              <div
                style={{
                  padding: "24px",
                  borderRadius: "var(--radius)",
                  border: "1px solid var(--border)",
                  background: "var(--bg-card)",
                  transition: "border-color var(--transition), transform var(--transition)",
                  cursor: "default",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "var(--border-hover)";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "var(--border)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "var(--radius-sm)",
                    background: "var(--accent-dim)",
                    color: "var(--accent)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "14px",
                  }}
                >
                  {item.icon}
                </div>
                <h3
                  style={{
                    fontWeight: 600,
                    fontSize: "0.95rem",
                    color: "var(--text-primary)",
                    marginBottom: "8px",
                  }}
                >
                  {item.title}
                </h3>
                <p style={{ fontSize: "0.875rem", color: "var(--text-secondary)", lineHeight: 1.6 }}>
                  {item.desc}
                </p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
          .stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
    </section>
  );
}
