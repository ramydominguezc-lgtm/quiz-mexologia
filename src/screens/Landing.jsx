// Pantalla de bienvenida. CTA grande para arrancar el quiz.

import Logo from "../components/Logo.jsx";

export default function Landing({ onStart }) {
  return (
    <section
      style={{
        minHeight: "100dvh",
        background: "var(--indio-negro)",
        color: "var(--indio-blanco)",
        display: "flex",
        flexDirection: "column",
        padding: "32px 24px 28px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background blob de marca */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          width: 520,
          height: 520,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(0,96,64,0.45) 0%, rgba(0,96,64,0) 65%)",
          top: -180,
          right: -180,
          pointerEvents: "none",
        }}
      />
      <div
        aria-hidden
        style={{
          position: "absolute",
          width: 380,
          height: 380,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(198,170,118,0.18) 0%, rgba(198,170,118,0) 65%)",
          bottom: -160,
          left: -120,
          pointerEvents: "none",
        }}
      />

      {/* Logo arriba */}
      <div className="anim-fade-up" style={{ display: "flex", justifyContent: "center", marginTop: 8 }}>
        <Logo variant="blanco" size={160} />
      </div>

      {/* Imagen hero — vitrolero */}
      <div
        className="anim-fade-up delay-1"
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          margin: "16px 0",
          position: "relative",
        }}
      >
        <img
          src="/brand/vitrolero-tamarindo.png"
          alt="Vitrolero Mexología"
          className="anim-float"
          style={{
            maxHeight: "42vh",
            maxWidth: "78%",
            objectFit: "contain",
            filter: "drop-shadow(0 24px 40px rgba(0,0,0,0.55))",
          }}
        />
      </div>

      {/* Tagline */}
      <div className="anim-fade-up delay-2" style={{ textAlign: "center", marginBottom: 14 }}>
        <p
          className="t-display uppercase"
          style={{
            color: "var(--indio-oro)",
            fontSize: 14,
            letterSpacing: 6,
            margin: 0,
          }}
        >
          DESCUBRE
        </p>
        <h1
          className="t-display"
          style={{
            color: "var(--indio-blanco)",
            fontSize: 52,
            lineHeight: 0.95,
            fontWeight: 400,
            margin: "6px 0 4px",
            letterSpacing: 1,
            textShadow: "3px 3px 0 rgba(0,0,0,0.45)",
          }}
        >
          ¿QUÉ MEXOLOGÍA
        </h1>
        <h1
          className="t-display"
          style={{
            color: "var(--indio-oro)",
            fontSize: 72,
            lineHeight: 0.95,
            fontWeight: 400,
            margin: 0,
            letterSpacing: 1,
            textShadow: "3px 3px 0 rgba(0,0,0,0.45)",
          }}
        >
          ERES?
        </h1>
        <p
          className="t-script"
          style={{
            color: "rgba(255,255,255,0.85)",
            fontSize: 18,
            marginTop: 12,
            lineHeight: 1.2,
          }}
        >
          Sabores que cuentan quiénes somos
        </p>
      </div>

      {/* CTA */}
      <button
        type="button"
        onClick={onStart}
        className="anim-fade-up delay-3 anim-pulse-glow"
        style={{
          width: "100%",
          padding: "18px 24px",
          background: "var(--indio-oro)",
          color: "var(--indio-negro)",
          fontFamily: "var(--font-display)",
          fontSize: 24,
          letterSpacing: 3,
          borderRadius: "var(--radius-md)",
          boxShadow: "var(--shadow-stencil)",
          transition: "transform var(--transition-fast)",
        }}
        onPointerDown={(e) => (e.currentTarget.style.transform = "scale(0.97)")}
        onPointerUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
        onPointerLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
      >
        EMPEZAR EL QUIZ
      </button>

      <p
        className="anim-fade-up delay-4"
        style={{
          textAlign: "center",
          marginTop: 14,
          fontSize: 12,
          color: "rgba(255,255,255,0.5)",
          letterSpacing: 1,
        }}
      >
        6 PREGUNTAS · 1 MINUTO · 4 ARQUETIPOS
      </p>
    </section>
  );
}
