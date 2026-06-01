// Tarjeta invisible que html2canvas convierte en PNG compartible.
// Renderizada fuera del viewport. Dimensiones fijas 360x640.

export default function ShareCard({ archetype, canjeCode }) {
  if (!archetype) return null;
  const c = archetype.color;

  return (
    <div
      id="share-card"
      aria-hidden
      style={{
        position: "fixed",
        left: "-9999px",
        top: 0,
        width: 360,
        height: 640,
        background: `linear-gradient(160deg, ${c.dark} 0%, ${c.primary} 60%, ${c.accent} 100%)`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "28px 24px",
        boxSizing: "border-box",
        overflow: "hidden",
      }}
    >
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: 4 }}>
        <p
          style={{
            color: "rgba(255,255,255,0.85)",
            fontFamily: "'Damn', 'Protest Anton', sans-serif",
            fontSize: 13,
            letterSpacing: 4,
            margin: 0,
          }}
        >
          INDIO
        </p>
        <p
          style={{
            color: "#FFFFFF",
            fontFamily: "'Damn', 'Protest Anton', sans-serif",
            fontSize: 24,
            letterSpacing: 1,
            margin: 0,
            lineHeight: 1,
          }}
        >
          MEXOLOGIA
        </p>
      </div>

      {/* Identidad */}
      <div style={{ textAlign: "center", marginTop: 18 }}>
        <p
          style={{
            color: "rgba(255,255,255,0.7)",
            fontFamily: "'Oswald', sans-serif",
            fontSize: 12,
            letterSpacing: 5,
            margin: 0,
          }}
        >
          SOY
        </p>
        <p
          style={{
            color: "#FFFFFF",
            fontFamily: "'Damn', 'Protest Anton', sans-serif",
            fontSize: 42,
            lineHeight: 1,
            margin: "6px 0 0 0",
            letterSpacing: 0.5,
            textShadow: "3px 3px 0 rgba(0,0,0,0.35)",
          }}
        >
          {archetype.name.toUpperCase()}
        </p>
        <p
          style={{
            color: "rgba(255,255,255,0.9)",
            fontFamily: "'CenturyOfBrush', cursive",
            fontSize: 22,
            margin: "10px 0 0 0",
            lineHeight: 1.1,
          }}
        >
          {archetype.subtitle}
        </p>
      </div>

      {/* Imagen central */}
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", marginTop: 6 }}>
        <img
          src={archetype.image}
          alt=""
          crossOrigin="anonymous"
          style={{
            maxHeight: 240,
            maxWidth: "85%",
            objectFit: "contain",
            filter: "drop-shadow(0 12px 24px rgba(0,0,0,0.35))",
          }}
        />
      </div>

      {/* Pill sabor */}
      <div
        style={{
          background: "rgba(255,255,255,0.95)",
          color: c.dark,
          fontFamily: "'Damn', 'Protest Anton', sans-serif",
          fontSize: 14,
          padding: "8px 18px",
          borderRadius: 999,
          letterSpacing: 1.5,
          marginBottom: 12,
        }}
      >
        SABOR · {archetype.saborTag.toUpperCase()}
      </div>

      {/* Footer */}
      <div style={{ textAlign: "center" }}>
        <p
          style={{
            color: "rgba(255,255,255,0.85)",
            fontFamily: "'Oswald', sans-serif",
            fontSize: 12,
            letterSpacing: 2,
            margin: 0,
          }}
        >
          {archetype.hashtag} · #QuéMexoEres
        </p>
        {canjeCode && (
          <p
            style={{
              color: "#FFFFFF",
              fontFamily: "'Damn', 'Protest Anton', sans-serif",
              fontSize: 13,
              letterSpacing: 3,
              margin: "6px 0 0 0",
              opacity: 0.95,
            }}
          >
            CÓDIGO: {canjeCode}
          </p>
        )}
      </div>
    </div>
  );
}
