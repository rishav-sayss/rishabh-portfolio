"use client";

import { motion } from "framer-motion";
import { Mail, ArrowUpRight } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";
import FadeUp from "./FadeUp";
import SectionLabel from "./SectionLabel";
import { personalInfo, socialLinks } from "../data/portfolio";

const iconMap: Record<string, React.ReactNode> = {
  github: <GitHubIcon size={18} />,
  linkedin: <LinkedInIcon size={18} />,
  mail: <Mail size={18} />,
};

export default function Contact() {
  return (
    <section
      id="contact"
      style={{
        padding: "120px 24px",
        maxWidth: "1100px",
        margin: "0 auto",
        textAlign: "center",
      }}
    >
      <FadeUp>
        <SectionLabel label="Contact" />
      </FadeUp>

      <FadeUp delay={0.1}>
        <h2
          style={{
            fontSize: "clamp(2rem, 5vw, 3.5rem)",
            fontWeight: 700,
            lineHeight: 1.1,
            letterSpacing: "-0.03em",
            color: "var(--text-primary)",
            marginTop: "20px",
            marginBottom: "20px",
          }}
        >
          Let&apos;s build something{" "}
          <span style={{ color: "var(--accent)" }}>together.</span>
        </h2>
      </FadeUp>

      <FadeUp delay={0.2}>
        <p
          style={{
            color: "var(--text-secondary)",
            maxWidth: "460px",
            margin: "0 auto 48px",
            fontSize: "1rem",
            lineHeight: 1.7,
          }}
        >
          I&apos;m currently open to frontend roles, internships, and interesting
          collaborations. Drop me a line — I reply within 24 hours.
        </p>
      </FadeUp>

      <FadeUp delay={0.25}>
        <motion.a
          href={`mailto:${personalInfo.email}`}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "10px",
            padding: "16px 32px",
            borderRadius: "var(--radius-sm)",
            background: "var(--accent)",
            color: "white",
            textDecoration: "none",
            fontWeight: 600,
            fontSize: "1rem",
            marginBottom: "48px",
            letterSpacing: "0.01em",
          }}
        >
          <Mail size={18} />
          {personalInfo.email}
          <ArrowUpRight size={16} />
        </motion.a>
      </FadeUp>

      <FadeUp delay={0.3}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "20px",
            maxWidth: "320px",
            margin: "0 auto 40px",
          }}
        >
          <div style={{ flex: 1, height: "1px", background: "var(--border)" }} />
          <span style={{ fontSize: "0.78rem", color: "var(--text-muted)", fontWeight: 500 }}>
            OR FIND ME ON
          </span>
          <div style={{ flex: 1, height: "1px", background: "var(--border)" }} />
        </div>
      </FadeUp>

      <FadeUp delay={0.35}>
        <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
          {socialLinks.map((link) => (
            <motion.a
              key={link.label}
              href={link.url}
              target={link.icon !== "mail" ? "_blank" : undefined}
              rel="noopener noreferrer"
              aria-label={link.label}
              whileHover={{ scale: 1.1, y: -3 }}
              whileTap={{ scale: 0.95 }}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "10px 20px",
                borderRadius: "var(--radius-sm)",
                border: "1px solid var(--border)",
                background: "var(--bg-card)",
                color: "var(--text-secondary)",
                textDecoration: "none",
                fontSize: "0.875rem",
                fontWeight: 500,
                transition: "all var(--transition)",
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
              {iconMap[link.icon]}
              {link.label}
            </motion.a>
          ))}
        </div>
      </FadeUp>
    </section>
  );
}
