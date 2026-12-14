"use client";

import Link from "next/link";
import { useState } from "react";
import { Wordmark } from "./Logo";
import { MAIN_NAV } from "./nav";

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <div className="container header-inner">
        <Link href="/" className="brand" aria-label="Inicio: Paymex × Openbank">
          <Wordmark size={30} />
          <span className="brand-x" aria-hidden="true">×</span>
          <span className="brand-ob">Openbank</span>
        </Link>
        <button
          type="button"
          className="menu-btn"
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? "Cerrar" : "Menú"}
        </button>
        <nav id="main-nav" className={`nav${open ? " open" : ""}`} aria-label="Principal">
          {MAIN_NAV.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
