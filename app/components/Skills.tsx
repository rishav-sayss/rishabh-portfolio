"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Monitor, Server, GitBranch } from "lucide-react";
import FadeUp from "./FadeUp";
import SectionLabel from "./SectionLabel";
import { skillCategories } from "../data/portfolio";

const iconMap: Record<string, React.ReactNode> = {
  monitor: <Monitor size={18} />,
  server: <Server size={18} />,
  "git-branch": <GitBranch size={18} />,
};

export default function Skills() {
  const [activeTab, setActiveTab] = useState<"Frontend" | "Backend" | "DevOps">("Frontend");
  const activeCategory = skillCategories.find((c) => c.category === activeTab)!;

  return (
    <section
      id="skills"
      style={{
        padding: "100px 24px",
        background: "var(--bg-2)",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <FadeUp>
          <SectionLabel label="Skills" />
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
              marginBottom: "40px",
            }}
          >
            Tools I work with
          </h2>
        </FadeUp>

        {/* Tabs */}
        <FadeUp delay={0.15}>
          <div
            style={{
              display: "flex",
              gap: "8px",
              marginBottom: "40px",
              flexWrap: "wrap",
            }}
          >
            {skillCategories.map((cat) => (
              <button
                key={cat.category}
                onClick={() => setActiveTab(cat.category)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "9px 18px",
                  borderRadius: "var(--radius-sm)",
                  border: "1px solid",
                  borderColor:
                    activeTab === cat.category ? "var(--accent)" : "var(--border)",
                  background:
                    activeTab === cat.category ? "var(--accent-dim)" : "transparent",
                  color:
                    activeTab === cat.category
                      ? "var(--accent)"
                      : "var(--text-secondary)",
                  fontWeight: 500,
                  fontSize: "0.875rem",
                  cursor: "pointer",
                  transition: "all var(--transition)",
                }}
              >
                {iconMap[cat.icon]}
                {cat.category}
              </button>
            ))}
          </div>
        </FadeUp>

        {/* Skills grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: "16px",
            }}
          >
            {activeCategory.skills.map((skill, i) => (
              <SkillCard key={skill.name} skill={skill} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

function SkillCard({
  skill,
  index,
}: {
  skill: { name: string; level: number };
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.4 }}
      whileHover={{ y: -2 }}
      style={{
        padding: "20px",
        borderRadius: "var(--radius)",
        border: "1px solid var(--border)",
        background: "var(--bg-card)",
        transition: "border-color var(--transition)",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "var(--border-hover)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "var(--border)";
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "12px",
        }}
      >
        <span style={{ fontWeight: 600, fontSize: "0.9rem", color: "var(--text-primary)" }}>
          {skill.name}
        </span>
        <span style={{ fontSize: "0.78rem", color: "var(--text-muted)", fontWeight: 500 }}>
          {skill.level}%
        </span>
      </div>

      {/* Bar */}
      <div
        style={{
          height: "4px",
          borderRadius: "99px",
          background: "var(--border)",
          overflow: "hidden",
        }}
      >
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${skill.level}%` }}
          transition={{ delay: 0.2 + index * 0.06, duration: 0.8, ease: "easeOut" }}
          style={{
            height: "100%",
            borderRadius: "99px",
            background: "linear-gradient(90deg, var(--accent), var(--accent-hover))",
          }}
        />
      </div>
    </motion.div>
  );
}
