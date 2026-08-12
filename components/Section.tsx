import type { CSSProperties, ReactNode } from "react";

type SectionBackground = "white" | "grey-light";

type SectionProps = {
  children: ReactNode;
  background?: SectionBackground;
  id?: string;
};

export function Section({ children, background = "white", id }: SectionProps) {
  const isGrey = background === "grey-light";
  const style: CSSProperties = isGrey
    ? ({ "--eng-vignette-rgb": "245, 245, 245", backgroundColor: "#F5F5F5" } as CSSProperties)
    : {};

  return (
    <section
      id={id}
      className="w-full scroll-mt-[70px] py-10 md:py-16 engineering-bg"
      style={style}
    >
      {children}
    </section>
  );
}
