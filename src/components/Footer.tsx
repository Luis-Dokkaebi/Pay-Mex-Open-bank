import Link from "next/link";
import { Wordmark } from "./Logo";
import { DOC_NAV } from "./nav";

export function Footer() {
  const half = Math.ceil(DOC_NAV.length / 2);
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Wordmark size={30} />
          <p style={{ marginTop: 14 }}>
            Propuesta conceptual sujeta a diagnóstico, validación técnica y aprobación de Openbank. Todas las cifras
            mostradas son datos de demostración o supuestos editables.
          </p>
          <p className="small">
            Openbank es marca de su titular. Esta demo no usa su identidad visual ni se conecta a sus sistemas.
          </p>
        </div>
        <ul aria-label="Entregables (1)">
          {DOC_NAV.slice(0, half).map((l) => (
            <li key={l.href + l.label}>
              <Link href={l.href}>{l.label}</Link>
            </li>
          ))}
        </ul>
        <ul aria-label="Entregables (2)">
          {DOC_NAV.slice(half).map((l) => (
            <li key={l.href + l.label}>
              <Link href={l.href}>{l.label}</Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
