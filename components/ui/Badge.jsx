import { cn } from "@/lib/utils";

const TONES = {
  emerald: "bg-emerald-soft text-emerald-dark border-emerald-brand/20",
  navy: "bg-navy-soft text-navy border-navy/15",
  gold: "bg-gold-soft text-gold-dark border-gold/30",
  neutral: "bg-surface-paper text-ink-subtle border-surface-border",
};

export function Badge({ children, tone = "navy", className }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold tracking-wide",
        TONES[tone] || TONES.navy,
        className
      )}
    >
      {children}
    </span>
  );
}
