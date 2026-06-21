 "use client";

import { useEffect, useRef, CSSProperties } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ScrollRevealTextProps {
  heading: string;
  subtitle?: string;
  headingStyle?: CSSProperties;
  subtitleStyle?: CSSProperties;
  className?: string;
}

export default function ScrollRevealText({
  heading,
  subtitle,
  headingStyle,
  subtitleStyle,
  className = "",
}: ScrollRevealTextProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const wordsRef = useRef<HTMLSpanElement[]>([]);
  const subtitleRef = useRef<HTMLParagraphElement>(null);

  const words = heading.split(" ");

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Word-by-word reveal
      gsap.fromTo(
        wordsRef.current,
        { y: 80, opacity: 0, rotateX: -40 },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 0.9,
          ease: "power4.out",
          stagger: 0.1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",       // fires when section is 85% into viewport
            toggleActions: "play none none none",
          },
        }
      );

      // Subtitle fade in — only if subtitle exists
      if (subtitleRef.current) {
        gsap.fromTo(
          subtitleRef.current,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            delay: 0.5,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef} className={className}>
      <h1
        style={{
          perspective: "800px",
          display: "flex",
          flexWrap: "wrap",
          gap: "0 0.3em",
          ...headingStyle,       // your exact styles from Hero.tsx apply here
        }}
      >
        {words.map((word, i) => (
          <span
            key={i}
            ref={(el) => { if (el) wordsRef.current[i] = el; }}
            style={{ display: "inline-block", willChange: "transform, opacity" }}
          >
            {word}
          </span>
        ))}
      </h1>

      {subtitle && (
        <p
          ref={subtitleRef}
          style={{
            willChange: "transform, opacity",
            ...subtitleStyle,
          }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}