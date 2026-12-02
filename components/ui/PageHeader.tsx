import Eyebrow from "./Eyebrow";

export default function PageHeader({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="technical-grid border-b border-line">
      <div className="container-repere py-20 md:py-28">
        <Eyebrow className="mb-6">{eyebrow}</Eyebrow>
        <h1 className="max-w-4xl text-4xl md:text-6xl">{title}</h1>
        {intro && (
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
            {intro}
          </p>
        )}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
