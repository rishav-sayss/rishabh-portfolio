interface SectionLabelProps {
  label: string;
  className?: string;
}

export default function SectionLabel({ label, className = "" }: SectionLabelProps) {
  return (
    <span
      className={`inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase ${className}`}
      style={{ color: "var(--accent)" }}
    >
      <span
        style={{
          display: "inline-block",
          width: "24px",
          height: "1px",
          background: "var(--accent)",
        }}
      />
      {label}
    </span>
  );
}
