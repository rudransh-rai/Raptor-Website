import type { ReactNode } from "react";

type ContentBlockProps = {
  children: ReactNode;
};

export function ContentBlock({ children }: ContentBlockProps) {
  return <div className="max-w-[500px] space-y-6">{children}</div>;
}
