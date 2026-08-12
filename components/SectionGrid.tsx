import type { ReactNode } from "react";

type SectionGridVariant = "default" | "reverse";

type SectionGridProps = {
  text: ReactNode;
  visual: ReactNode;
  variant?: SectionGridVariant;
};

export function SectionGrid({
  text,
  visual,
  variant = "default",
}: SectionGridProps) {
  const isReverse = variant === "reverse";

  return (
    <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-20">
      <div className={isReverse ? "md:order-2" : undefined}>{text}</div>
      <div className={isReverse ? "md:order-1" : undefined}>{visual}</div>
    </div>
  );
}
