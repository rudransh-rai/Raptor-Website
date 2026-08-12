import type { ReactNode } from "react";

type Tag = "div" | "section" | "main" | "article";

type Props = {
  children: ReactNode;
  /** Extra Tailwind / CSS classes applied alongside engineering-bg */
  className?: string;
  /** HTML element to render — defaults to div */
  as?: Tag;
  /**
   * Background color variant.
   * "white"      → default white vignette  (#FFFFFF)
   * "grey-light" → grey-light vignette (#F5F5F5)
   *                Sets --eng-vignette-rgb so the radial fade matches the surface.
   */
  variant?: "white" | "grey-light";
};

const variantStyle: Record<NonNullable<Props["variant"]>, string> = {
  white: "",
  "grey-light": "bg-grey-light [--eng-vignette-rgb:245,245,245]",
};

export function TechnicalBackground({
  children,
  className = "",
  as: Tag = "div",
  variant = "white",
}: Props) {
  const variantClass = variantStyle[variant];

  return (
    <Tag
      className={["engineering-bg", "relative", variantClass, className]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </Tag>
  );
}
