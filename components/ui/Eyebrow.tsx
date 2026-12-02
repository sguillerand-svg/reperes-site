export default function Eyebrow({
  children,
  className = "",
  code,
}: {
  children: React.ReactNode;
  className?: string;
  /** code technique optionnel affiché avant le libellé, ex "U-01" */
  code?: string;
}) {
  return (
    <p className={`eyebrow flex items-center gap-2 ${className}`}>
      {code && (
        <span className="text-cobalt" aria-hidden>
          {code}
        </span>
      )}
      <span>{children}</span>
    </p>
  );
}
