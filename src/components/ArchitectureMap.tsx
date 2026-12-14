"use client";

import { useState } from "react";
import { ARCH_LAYERS } from "@/data/architecture";
import { STARTUPS } from "@/data/startups";
import { List, Section } from "./ui";

export function ArchitectureMap() {
  const [selected, setSelected] = useState<string>(ARCH_LAYERS[3].id);
  const layer = ARCH_LAYERS.find((l) => l.id === selected) ?? ARCH_LAYERS[0];

  return (
    <Section
      id="arquitectura"
      alt
      eyebrow="Pantalla 3 · Mapa de arquitectura"
      title="Seis capas compartidas por las 13 startups"
      lead="Selecciona una capa para ver sus componentes. El core bancario permanece fuera del perímetro de Paymex y bajo control exclusivo de Openbank."
    >
      <div className="arch">
        <div className="arch-zone" role="group" aria-label="Perímetro Paymex">
          <span className="zone-label">Perímetro Paymex · capa complementaria</span>
          <div style={{ marginTop: 8 }}>
            <strong className="small">Aplicaciones (13 startups)</strong>
            <div className="apps">
              {STARTUPS.map((s) => (
                <span className="chip" key={s.slug}>
                  {s.name}
                </span>
              ))}
            </div>
          </div>
          {[...ARCH_LAYERS].reverse().map((l) => (
            <button
              type="button"
              key={l.id}
              className="layer-btn"
              aria-pressed={selected === l.id}
              onClick={() => setSelected(l.id)}
            >
              <span>
                <strong>{l.short}</strong>
                <br />
                <span className="small muted">{l.title}</span>
              </span>
              <span aria-hidden="true">›</span>
            </button>
          ))}
        </div>
        <div style={{ display: "grid", gap: 12, alignContent: "start" }}>
          <div className="core-box">
            <span className="badge teal" style={{ alignSelf: "flex-start" }}>
              Límite de confianza
            </span>
            <h3>Core bancario y sistemas de registro de Openbank</h3>
            <p className="small" style={{ margin: 0 }}>
              Bajo control de Openbank. Saldos, libro mayor, límites, datos maestros y decisiones reguladas no se
              modifican desde Paymex.
            </p>
          </div>
          <div className="flow-arrow">
            ⇅ APIs, eventos, colas y archivos controlados
            <br />
            solo con autorización formal
          </div>
          <div className="card">
            <h3>{layer.title}</h3>
            <List items={layer.items} />
          </div>
        </div>
      </div>
    </Section>
  );
}
