"use client";

import { useCallback, useEffect, useState } from "react";

const PREFIX = "paymex-demo:";

/**
 * Estado persistido solo en sessionStorage del navegador.
 * Nada se envía a Openbank ni a terceros.
 */
export function useSessionState<T>(key: string, initial: T): [T, (next: T) => void, () => void] {
  const [value, setValue] = useState<T>(initial);

  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem(PREFIX + key);
      if (raw !== null) setValue(JSON.parse(raw) as T);
    } catch {
      // Almacenamiento no disponible o JSON inválido: se mantiene el valor inicial.
    }
  }, [key]);

  const update = useCallback(
    (next: T) => {
      setValue(next);
      try {
        window.sessionStorage.setItem(PREFIX + key, JSON.stringify(next));
      } catch {
        // Modo privado o cuota llena: el estado sigue en memoria.
      }
    },
    [key],
  );

  const reset = useCallback(() => {
    setValue(initial);
    try {
      window.sessionStorage.removeItem(PREFIX + key);
    } catch {
      // Ignorado a propósito: no hay nada que limpiar.
    }
  }, [key, initial]);

  return [value, update, reset];
}
