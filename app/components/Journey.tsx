"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { GraduationCap, FolderGit2, Award } from "lucide-react";
import FadeUp from "./FadeUp";
import SectionLabel from "./SectionLabel";
import { timeline } from "../data/portfolio";
import type { TimelineItem } from "../types";

const typeConfig: Record<
  TimelineItem["type"],
  { icon: React.ReactNode; color: string; bg: string }
> = {
  education: {
    icon: <GraduationCap size={16} />,
    color: "#6366f1",
    bg: "rgba(99,102,241,0.12)",
  },
  project: {
    icon: <FolderGit2 size={16} />,
    color: "#22c55e",
    bg: "rgba(34,197,94,0.12)",
  },
  certification: {
    icon: <Award size={16} />,
    color: "#f59e0b",
    bg: "rgba(245,158,11,0.12)",
  },
};

function TimelineCard({ item, index }: { item: TimelineItem; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const cfg = typeConfig[item.type];
  const isLeft = index % 2 === 0;

  return (
    <div
      ref={ref}
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 48px 1fr",
        gap: "0",
        alignItems: "start",
        marginBottom: "32px",
        position: "relative",
      }}
      className="timeline-row"
    >
      {/* Left content (even) */}
      <div style={{ padding: "0 24px 0 0", display: isLeft ? "block" : "block" }}>
        {isLeft ? (
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <TimelineCardContent item={item} cfg={cfg} align="right" />
          </motion.div>
        ) : (
          <div />
        )}
      </div>

      {/* Center dot */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={isInView ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 0.3, delay: 0.05 }}
          style={{
            width: "40px",
            height: "40px",
            borderRadius: "50%",
            background: cfg.bg,
            border: `2px solid ${cfg.color}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: cfg.color,
            position: "relative",
            zIndex: 2,
            flexShrink: 0,
          }}
        >
          {cfg.icon}
        </motion.div>
      </div>

      {/* Right content (odd) */}
      <div style={{ padding: "0 0 0 24px" }}>
        {!isLeft ? (
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <TimelineCardContent item={item} cfg={cfg} align="left" />
          </motion.div>
        ) : (
          <div />
        )}
      </div>
    </div>
  );
}

function TimelineCardContent({
  item,
  cfg,
  align,
}: {
  item: TimelineItem;
  cfg: { icon: React.ReactNode; color: string; bg: string };
  align: "left" | "right";
}) {
  return (
    <div
      style={{
        padding: "20px",
        borderRadius: "var(--radius)",
        border: "1px solid var(--border)",
        background: "var(--bg-card)",
        textAlign: align,
        transition: "border-color var(--transition)",
      }}
      onMouseEnter={(e) =>
        (e.currentTarget.style.borderColor = "var(--border-hover)")
      }
      onMouseLeave={(e) =>
        (e.currentTarget.style.borderColor = "var(--border)")
      }
    >
      <span
        style={{
          display: "inline-block",
          fontSize: "0.72rem",
          fontWeight: 600,
          color: cfg.color,
          letterSpacing: "0.05em",
          marginBottom: "6px",
        }}
      >
        {item.year}
      </span>
      <h3
        style={{
          fontWeight: 700,
          fontSize: "0.95rem",
          color: "var(--text-primary)",
          marginBottom: "4px",
          lineHeight: 1.3,
        }}
      >
        {item.title}
      </h3>
      <p
        style={{
          fontSize: "0.8rem",
          color: cfg.color,
          fontWeight: 600,
          marginBottom: "8px",
        }}
      >
        {item.organization}
      </p>
      <p style={{ fontSize: "0.825rem", color: "var(--text-secondary)", lineHeight: 1.6 }}>
        {item.description}
      </p>
    </div>
  );
}

export default function Journey() {
  return (
    <section
      id="journey"
      style={{
        padding: "100px 24px",
        background: "var(--bg-2)",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <FadeUp>
          <SectionLabel label="Journey" />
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
            How I got here
          </h2>
        </FadeUp>

        <FadeUp delay={0.15}>
          <p
            style={{
              color: "var(--text-secondary)",
              marginBottom: "64px",
              maxWidth: "440px",
            }}
          >
            Education, projects, and certifications — the milestones that shaped my path as a developer.
          </p>
        </FadeUp>

        {/* Timeline */}
        <div style={{ position: "relative" }}>
          {/* Vertical line */}
          <div
            aria-hidden
            style={{
              position: "absolute",
              left: "50%",
              top: 0,
              bottom: 0,
              width: "1px",
              background: "var(--border)",
              transform: "translateX(-50%)",
              zIndex: 1,
            }}
            className="timeline-line"
          />

          {timeline.map((item, i) => (
            <TimelineCard key={item.id} item={item} index={i} />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 720px) {
          .timeline-row {
            grid-template-columns: 40px 1fr !important;
          }
          .timeline-line {
            left: 20px !important;
          }
        }
      `}</style>
    </section>
  );
}
