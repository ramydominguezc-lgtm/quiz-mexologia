// Pantalla de resultado. Muestra el arquetipo, acciones y código de canje.

import { useMemo, useState } from "react";
import { generateCanjeCode, getExpiryDate } from "../utils/codeGenerator.js";
import { shareCard, shareLink } from "../utils/cardExporter.js";
import ShareCard from "../components/ShareCard.jsx";

export default function Result({ archetype, onSeeRecipe, onRestart }) {
  const c = archetype.color;
  const canjeCode = useMemo(() => generateCanjeCode(), []);
  const expiry = useMemo(() => getExpiryDate(), []);
  const [copied, setCopied] = useState(false);
  const [sharing, setSharing] = useState(false);

  async function handleShare() {
    if (sharing) return;
    setSharing(true);
    await shareCard("share-card", archetype);
    setSharing(false);
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(canjeCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch (e) {
      console.error("Copy error:", e);
    }
  }

  const displayCode = canjeCode.replace(/-/g, " · ");

  return (
    <section
      style={{
        background: "var(--indio-negro)",
        color: "var(--indio-blanco)",
        minHeight: "100dvh",
      }}
    >
      {/* HERO del arquetipo */}
      <div
        className="anim-fade-in"
        style={{
          background: `linear-gradient(170deg, ${c.dark} 0%, ${c.primary} 70%, ${c.accent} 110%)`,
          padding: "32px 24px 36px",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Texturas decorativas */}
        <div
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.1) 0%, transparent 40%), radial-gradient(circle at 80% 80%, rgba(0,0,0,0.2) 0%, transparent 50%)",
            pointerEvents: "none",
          }}
        />

        <p
          className="t-display uppercase anim-fade-up"
          style={{
            color: "rgba(255,255,255,0.85)",
            fontSize: 14,
            letterSpacing: 6,
            margin: 0,
            position: "relative",
          }}
        >
          ERES
        </p>

        <h1
          className="t-display anim-fade-up delay-1"
          style={{
            color: "var(--indio-blanco)",
            fontSize: 48,
            lineHeight: 0.95,
            fontWeight: 400,
            margin: "8px 0 4px",
            letterSpacing: 1,
            textShadow: "3px 3px 0 rgba(0,0,0,0.35)",
            position: "relative",
          }}
        >
          {archetype.name.toUpperCase()}
        </h1>

        <p
          className="t-script anim-fade-up delay-2"
          style={{
            color: "rgba(255,255,255,0.95)",
            fontSize: 20,
            margin: "8px auto 18px",
            maxWidth: 300,
            lineHeight: 1.2,
            position: "relative",
          }}
        >
          {archetype.subtitle}
        </p>

        <div
          className="anim-fade-up delay-3"
          style={{
            position: "relative",
            display: "flex",
            justifyContent: "center",
            margin: "12px 0 18px",
          }}
        >
          <img
            src={archetype.image}
            alt={archetype.name}
            style={{
              height: 240,
              maxWidth: "78%",
              objectFit: "contain",
              filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.45))",
            }}
          />
        </div>

        <div
          className="anim-fade-up delay-4"
          style={{
            display: "inline-flex",
            background: "rgba(255,255,255,0.92)",
            color: c.dark,
            padding: "8px 18px",
            borderRadius: 999,
            fontFamily: "var(--font-display)",
            fontSize: 13,
            letterSpacing: 2,
            position: "relative",
          }}
        >
          SABOR · {archetype.saborTag.toUpperCase()}
        </div>
      </div>

      {/* Card de info sobre fondo crema */}
      <div
        style={{
          background: "var(--indio-crema)",
          color: "var(--indio-negro)",
          padding: "28px 22px 30px",
        }}
      >
        <p
          className="t-script"
          style={{
            fontSize: 22,
            lineHeight: 1.25,
            color: c.dark,
            marginBottom: 14,
            fontStyle: "italic",
          }}
        >
          "{archetype.tagline}"
        </p>
        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: 14.5,
            lineHeight: 1.55,
            color: "rgba(14,14,14,0.85)",
            marginBottom: 18,
            fontWeight: 300,
          }}
        >
          {archetype.description}
        </p>

        {/* Datos rápidos */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 8,
            marginTop: 18,
          }}
        >
          <DataPill label="TERRITORIO" value={archetype.territorio} color={c.dark} />
          <DataPill label="DESTILADO" value={archetype.destilado} color={c.dark} />
        </div>
      </div>

      {/* Acciones */}
      <div
        style={{
          padding: "24px 20px 12px",
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        <button
          type="button"
          onClick={handleShare}
          disabled={sharing}
          style={{
            width: "100%",
            padding: "16px",
            background: c.primary,
            color: c.text,
            fontFamily: "var(--font-display)",
            fontSize: 20,
            letterSpacing: 2,
            borderRadius: "var(--radius-md)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 10,
            boxShadow: "var(--shadow-stencil)",
            transition: "transform var(--transition-fast), opacity var(--transition-fast)",
            opacity: sharing ? 0.7 : 1,
          }}
        >
          <ShareIcon />
          {sharing ? "PREPARANDO..." : "COMPARTIR MI RESULTADO"}
        </button>

        <button
          type="button"
          onClick={onSeeRecipe}
          style={{
            width: "100%",
            padding: "14px",
            background: "transparent",
            border: "1.5px solid var(--indio-oro)",
            color: "var(--indio-oro)",
            fontFamily: "var(--font-display)",
            fontSize: 19,
            letterSpacing: 2,
            borderRadius: "var(--radius-md)",
            transition: "background var(--transition-fast)",
          }}
        >
          VER MI RECETA
        </button>
      </div>

      {/* Código de canje */}
      <div
        style={{
          margin: "20px 20px 20px",
          padding: "20px 18px",
          background: "#161616",
          border: "1px solid rgba(198,170,118,0.35)",
          borderRadius: "var(--radius-md)",
          textAlign: "center",
          position: "relative",
        }}
      >
        <p
          style={{
            color: "rgba(198,170,118,0.85)",
            fontFamily: "var(--font-body)",
            fontSize: 11,
            letterSpacing: 3,
            margin: 0,
          }}
        >
          TU MEXOLOGÍA GRATIS
        </p>
        <p
          className="t-display"
          style={{
            color: "var(--indio-oro)",
            fontSize: 26,
            letterSpacing: 4,
            margin: "10px 0 8px",
          }}
        >
          {displayCode}
        </p>
        <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 11, margin: 0 }}>
          Válido hasta {expiry}
        </p>
        <button
          type="button"
          onClick={handleCopy}
          style={{
            marginTop: 12,
            padding: "8px 18px",
            background: copied ? "var(--indio-oro)" : "transparent",
            color: copied ? "var(--indio-negro)" : "var(--indio-oro)",
            border: "1px solid var(--indio-oro)",
            borderRadius: 999,
            fontFamily: "var(--font-body)",
            fontSize: 12,
            letterSpacing: 2,
            transition: "all var(--transition-fast)",
          }}
        >
          {copied ? "¡COPIADO!" : "COPIAR CÓDIGO"}
        </button>
        <p
          style={{
            color: "rgba(255,255,255,0.4)",
            fontSize: 11,
            margin: "14px 0 0",
            lineHeight: 1.4,
          }}
        >
          Canjeable en Rappi, Uber Eats o en el stand Indio Mexología en festivales.
        </p>
      </div>

      {/* Footer viral */}
      <div
        style={{
          padding: "10px 20px 32px",
          textAlign: "center",
        }}
      >
        <p
          className="t-script"
          style={{ color: "var(--indio-blanco)", fontSize: 19, marginBottom: 12 }}
        >
          ¿Cuál Mexología es tu amigo?
        </p>
        <button
          type="button"
          onClick={() => shareLink(archetype)}
          style={{
            padding: "12px 22px",
            background: "var(--indio-verde)",
            color: "var(--indio-blanco)",
            fontFamily: "var(--font-display)",
            fontSize: 16,
            letterSpacing: 2,
            borderRadius: "var(--radius-md)",
            border: "1px solid rgba(255,255,255,0.18)",
          }}
        >
          RETAR A UN AMIGO
        </button>
        <button
          type="button"
          onClick={onRestart}
          style={{
            display: "block",
            margin: "18px auto 0",
            color: "rgba(255,255,255,0.55)",
            fontFamily: "var(--font-body)",
            fontSize: 13,
            letterSpacing: 1.5,
            textDecoration: "underline",
            textUnderlineOffset: 4,
          }}
        >
          REPETIR EL QUIZ
        </button>
      </div>

      {/* Tarjeta invisible para html2canvas */}
      <ShareCard archetype={archetype} canjeCode={canjeCode} />
    </section>
  );
}

function DataPill({ label, value, color }) {
  return (
    <div
      style={{
        padding: "10px 12px",
        background: "rgba(0,0,0,0.05)",
        borderRadius: "var(--radius-sm)",
        borderLeft: `3px solid ${color}`,
      }}
    >
      <p
        style={{
          fontFamily: "var(--font-display)",
          fontSize: 10,
          letterSpacing: 2,
          color: color,
          margin: 0,
        }}
      >
        {label}
      </p>
      <p
        style={{
          fontFamily: "var(--font-body)",
          fontSize: 12.5,
          color: "rgba(14,14,14,0.85)",
          margin: "3px 0 0",
          lineHeight: 1.3,
        }}
      >
        {value}
      </p>
    </div>
  );
}

function ShareIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
      <polyline points="16 6 12 2 8 6" />
      <line x1="12" y1="2" x2="12" y2="15" />
    </svg>
  );
}
