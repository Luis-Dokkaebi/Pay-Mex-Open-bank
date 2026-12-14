export function DemoBadge({ label = "Datos de demostración" }: { label?: string }) {
  return <span className="badge demo">{label}</span>;
}

export function HypBadge({ label = "Hipótesis por validar" }: { label?: string }) {
  return <span className="badge hyp">{label}</span>;
}

type SectionProps = {
  id: string;
  eyebrow: string;
  title: string;
  lead?: string;
  alt?: boolean;
  children: React.ReactNode;
};

export function Section({ id, eyebrow, title, lead, alt, children }: SectionProps) {
  return (
    <section id={id} className={`section${alt ? " alt" : ""}`} aria-labelledby={`${id}-title`}>
      <div className="container">
        <div className="eyebrow">{eyebrow}</div>
        <h2 id={`${id}-title`}>{title}</h2>
        {lead ? <p className="lead">{lead}</p> : null}
        <div style={{ marginTop: 24 }}>{children}</div>
      </div>
    </section>
  );
}

export function PageHead({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: string }) {
  return (
    <div className="page-head">
      <div className="container">
        <div className="eyebrow">{eyebrow}</div>
        <h1 style={{ fontSize: "clamp(1.8rem, 4vw, 2.6rem)" }}>{title}</h1>
        {lead ? <p className="lead">{lead}</p> : null}
      </div>
    </div>
  );
}

export function List({ items }: { items: readonly string[] }) {
  return (
    <ul>
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
  );
}
