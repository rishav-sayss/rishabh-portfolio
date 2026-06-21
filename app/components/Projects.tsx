"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { GitHubIcon } from "./SocialIcons";
import FadeUp from "./FadeUp";
import SectionLabel from "./SectionLabel";
import { projects } from "../data/portfolio";

// Minimal SVG illustrations for each project
const ProjectIllustration = ({ id }: { id: string }) => {
  const configs: Record<
    string,
    { bg: string; accent: string; label: string }
  > = {
    miniperplx: { bg: "#0f0f2e", accent: "#6366f1", label: "AI ✦" },
    "ai-battle-arena": { bg: "#0f1f0f", accent: "#22c55e", label: "LLM⚔" },
    snitch: { bg: "#1f0f18", accent: "#ec4899", label: "Shop" },
  };
  const c = configs[id] || { bg: "#111", accent: "#6366f1", label: "●" };

  return (
    <div
      style={{
        width: "100%",
        aspectRatio: "16/9",
        background: c.bg,
        borderRadius: "var(--radius-sm) var(--radius-sm) 0 0",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative grid lines */}
      <svg
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.2 }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id={`grid-${id}`} width="30" height="30" patternUnits="userSpaceOnUse">
            <path d="M 30 0 L 0 0 0 30" fill="none" stroke={c.accent} strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#grid-${id})`} />
      </svg>

      {/* Glow blob */}
      <div
        style={{
          position: "absolute",
          width: "120px",
          height: "120px",
          borderRadius: "50%",
          background: c.accent,
          opacity: 0.12,
          filter: "blur(40px)",
        }}
      />

      {/* Label */}
      <span
        style={{
          position: "relative",
          fontSize: "1.4rem",
          fontWeight: 700,
          color: c.accent,
          letterSpacing: "0.05em",
        }}
      >
        {c.label}
      </span>
    </div>
  );
};

export default function Projects() {
  return (
    <section
      id="projects"
      style={{
        padding: "100px 24px",
        maxWidth: "1100px",
        margin: "0 auto",
      }}
    >
      <FadeUp>
        <SectionLabel label="Featured Projects" />
      </FadeUp>

      <FadeUp delay={0.1}>
        <h2
          style={{
            fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)",
            fontWeight: 700,
            lineHeight: 1.2,
            letterSpacing: "-0.03em",
            color: "var(--text-primary)",
            marginTop: "16px",
            marginBottom: "12px",
          }}
        >
          Things I&apos;ve built
        </h2>
      </FadeUp>

      <FadeUp delay={0.15}>
        <p style={{ color: "var(--text-secondary)", marginBottom: "48px", maxWidth: "480px" }}>
          A selection of full-stack projects — each one a different problem, a different stack, a different lesson.
        </p>
      </FadeUp>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
          gap: "20px",
        }}
      >
        {projects.map((project, i) => (
          <FadeUp key={project.id} delay={0.1 + i * 0.1}>
            <motion.article
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              style={{
                borderRadius: "var(--radius)",
                border: "1px solid var(--border)",
                background: "var(--bg-card)",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                height: "100%",
                transition: "border-color var(--transition), box-shadow var(--transition)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "var(--border-hover)";
                e.currentTarget.style.boxShadow =
                  "0 8px 32px rgba(0,0,0,0.3)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--border)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <ProjectIllustration id={project.id} />

              <div style={{ padding: "24px", flex: 1, display: "flex", flexDirection: "column" }}>
                <h3
                  style={{
                    fontWeight: 700,
                    fontSize: "1.1rem",
                    color: "var(--text-primary)",
                    letterSpacing: "-0.01em",
                    marginBottom: "10px",
                  }}
                >
                  {project.title}
                </h3>

                <p
                  style={{
                    fontSize: "0.875rem",
                    color: "var(--text-secondary)",
                    lineHeight: 1.65,
                    marginBottom: "20px",
                    flex: 1,
                  }}
                >
                  {project.longDescription}
                </p>

                {/* Tech stack */}
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "6px",
                    marginBottom: "20px",
                  }}
                >
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      style={{
                        padding: "3px 10px",
                        borderRadius: "99px",
                        border: "1px solid var(--border)",
                        fontSize: "0.72rem",
                        fontWeight: 500,
                        color: "var(--text-muted)",
                        background: "var(--bg-2)",
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div style={{ display: "flex", gap: "10px" }}>
                  <motion.a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                      padding: "8px 14px",
                      borderRadius: "var(--radius-sm)",
                      border: "1px solid var(--border)",
                      color: "var(--text-secondary)",
                      textDecoration: "none",
                      fontSize: "0.8rem",
                      fontWeight: 500,
                      transition: "all var(--transition)",
                      background: "var(--bg-2)",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = "var(--text-primary)";
                      e.currentTarget.style.borderColor = "var(--border-hover)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = "var(--text-secondary)";
                      e.currentTarget.style.borderColor = "var(--border)";
                    }}
                  >
                    <GitHubIcon size={14} />
                    GitHub
                  </motion.a>

                  <motion.a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                      padding: "8px 14px",
                      borderRadius: "var(--radius-sm)",
                      border: "1px solid var(--accent)",
                      background: "var(--accent-dim)",
                      color: "var(--accent)",
                      textDecoration: "none",
                      fontSize: "0.8rem",
                      fontWeight: 500,
                      transition: "all var(--transition)",
                    }}
                  >
                    <ExternalLink size={14} />
                    Live Demo
                  </motion.a>
                </div>
              </div>
            </motion.article>
          </FadeUp>
        ))}
      </div>
    </section>
  );
}
