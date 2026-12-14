"use client";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="container section" style={{ borderTop: 0 }}>
      <h1>Algo salió mal</h1>
      <p className="lead">Ocurrió un error inesperado en la demostración. No se perdió ni envió ningún dato.</p>
      <button type="button" className="btn btn-primary" onClick={reset}>
        Reintentar
      </button>
    </div>
  );
}
