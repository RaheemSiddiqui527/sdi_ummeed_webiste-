import { cn } from "@/lib/utils";

export function SectionHeader({
  title,
  description,
  align = "center",
  className,
}) {
  const isCenter = align === "center";
  return (
    <div
      className={cn(
        "space-y-3",
        isCenter ? "mx-auto max-w-2xl text-center" : "max-w-3xl text-left",
        className
      )}
    >
      <h2 className="text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="text-base leading-relaxed text-ink-muted sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
