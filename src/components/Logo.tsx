type IsotypeProps = { size?: number; title?: string; className?: string };

/** Isotipo Paymex (vector recreado a partir del logotipo proporcionado). */
export function Isotype({ size = 32, title = "Paymex", className }: IsotypeProps) {
  return (
    <svg
      className={className}
      width={size * 0.75}
      height={size}
      viewBox="480 320 970 1290"
      role="img"
      aria-label={title}
      fill="currentColor"
    >
      <path d="M717 520V436q0-96 96-96h24q96 0 96 96v84z" />
      <path d="M994 520V436q0-96 96-96h24q96 0 96 96v84z" />
      <path d="M610 503h715q105 0 105 112v315H1218V755q0-27-38-40H768q-46 5-52 53v414q14 36 34 36h183v212H610q-107 0-107-105V610q0-107 107-107z" />
      <path d="M717 1420v62q0 108 108 108t108-108v-62z" />
      <rect x="1000" y="1000" width="342" height="342" rx="28" />
    </svg>
  );
}

/** Wordmark "PAYMEX BTC": isotipo + logotipo tipográfico. */
export function Wordmark({ size = 28 }: { size?: number }) {
  return (
    <span className="wordmark" style={{ fontSize: size * 0.62 }}>
      <Isotype size={size} title="" />
      <span aria-hidden="true">PAYMEX&nbsp;BTC</span>
      <span className="sr-only">Paymex BTC</span>
    </span>
  );
}
