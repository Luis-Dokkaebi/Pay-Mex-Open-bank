import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container section" style={{ borderTop: 0 }}>
      <h1>Página no encontrada</h1>
      <p className="lead">La sección solicitada no existe en esta demostración.</p>
      <Link className="btn btn-primary" href="/">
        Volver al inicio
      </Link>
    </div>
  );
}
