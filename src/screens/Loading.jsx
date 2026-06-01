// Transición animada de 2.5s antes del resultado.

import { useEffect, useState } from "react";

const PHRASES = [
  "Mezclando ingredientes...",
  "Analizando tu barrio...",
  "Descubriendo tu Mexología...",
  "Casi listo...",
];

export default function Loading({ onDone }) {
  const [phrase, setPhrase] = useState(0);

  useEffect(() => {
    const phraseTimer = setInterval(() => {
      setPhrase((p) => (p + 1) % PHRASES.length);
    }, 700);

    const doneTimer = setTimeout(() => onDone(), 2500);

    return () => {
      clearInterval(phraseTimer);
      clearTimeout(doneTimer);
    };
  }, [onDone]);

  return (
    <section
      style={{
        minHeight: "100dvh",
        background: "var(--indio-negro)",
        color: "var(--indio-blanco)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
        gap: 32,
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        aria-hidden
        style={{
          position: "absolute",
          width: 460,
          height: 460,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(0,96,64,0.5) 0%, rgba(0,96,64,0) 70%)",
        }}
      />

      <img
        src="/brand/vitrolero-tamarindo.png"
        alt="Mezclando..."
        className="anim-pulse"
        style={{
          width: "62%",
          maxWidth: 280,
          objectFit: "contain",
          filter: "drop-shadow(0 24px 40px rgba(0,0,0,0.6))",
          position: "relative",
          zIndex: 1,
        }}
      />

      <div style={{ textAlign: "center", position: "relative", zIndex: 1 }}>
        <div
          key={phrase}
          className="anim-fade-in"
          style={{
            color: "var(--indio-oro)",
            fontFamily: "var(--font-display)",
            fontSize: 22,
            letterSpacing: 2,
            minHeight: 32,
          }}
        >
          {PHRASES[phrase]}
        </div>
        <div
          style={{
            marginTop: 16,
            display: "flex",
            justifyContent: "center",
            gap: 8,
          }}
        >
          {PHRASES.map((_, i) => (
            <span
              key={i}
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                background:
                  i === phrase ? "var(--indio-oro)" : "rgba(255,255,255,0.25)",
                transition: "background var(--transition-fast)",
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
