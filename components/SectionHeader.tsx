type SectionHeaderProps = {
  title: string;
  subtitle?: string;
};

export function SectionHeader({ title, subtitle }: SectionHeaderProps) {
  return (
    <div className="mb-12">
      <h2 className="font-dot text-black">{title}</h2>
      {subtitle ? (
        <p className="font-sans text-text-secondary">{subtitle}</p>
      ) : null}
    </div>
  );
}
