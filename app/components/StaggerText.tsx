"use client";

import { motion } from "framer-motion";
import { CSSProperties } from "react";

interface StaggerTextProps {
  text: string;
  className?: string;
  style?: CSSProperties;
  delay?: number;
  tag?: "h1" | "h2" | "h3" | "p" | "span";
}

export default function StaggerText({
  text,
  className = "",
  style,
  delay = 0,
  tag: Tag = "h1",
}: StaggerTextProps) {
  const words = text.split(" ");

  return (
    <Tag className={className} style={style} aria-label={text}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{
            delay: delay + i * 0.06,
            duration: 0.5,
            ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
          }}
          style={{ display: "inline-block", marginRight: "0.3em" }}
        >
          {word}
        </motion.span>
      ))}
    </Tag>
  );
}
