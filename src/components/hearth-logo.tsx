interface HearthLogoProps {
  tone?: "dark" | "light";
  compact?: boolean;
  className?: string;
}

/**
 * Signature Workspace Coffee One stacked wordmark:
 * bold uppercase HEARTH & DESK anchored above a roast-terracotta micro-bar.
 */
export function HearthLogo({
  tone = "dark",
  compact = false,
  className = "",
}: HearthLogoProps) {
  const textColor = tone === "light" ? "text-white" : "text-charcoal";

  return (
    <span className={`inline-flex flex-col items-stretch select-none ${className}`}>
      <span
        className={`font-sans font-extrabold uppercase leading-none tracking-[-0.03em] whitespace-nowrap ${textColor} ${
          compact ? "text-[14px] sm:text-[15px]" : "text-[16px] sm:text-[18px]"
        }`}
      >
        Hearth <span className="text-terracotta">&amp;</span> Desk
      </span>
      <span
        className={`mt-1 inline-flex items-center justify-center rounded-[2px] bg-terracotta px-1.5 font-mono font-semibold uppercase leading-none tracking-[0.16em] text-white whitespace-nowrap ${
          compact ? "py-[2px] text-[7.5px]" : "py-[3px] text-[8.5px]"
        }`}
      >
        Coffee &amp; Workspace
      </span>
    </span>
  );
}
