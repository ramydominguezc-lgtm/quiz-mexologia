// Pantalla con receta detallada del arquetipo.

import { RECIPES } from "../data/recipes.js";

export default function Recipe({ archetype, onBack }) {
  const recipe = RECIPES[archetype.key];
  const c = archetype.color;

  return (
    <section
      style={{
        background: "var(--indio-crema)",
        color: "var(--indio-negro)",
        minHeight: "100dvh",
      }}
    >
      {/* Header con gradiente del arquetipo */}
      <div
        style={{
          background: `linear-gradient(170deg, ${c.dark} 0%, ${c.primary} 100%)`,
          padding: "26px 22px 28px",
          color: c.text,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <button
          type="button"
          onClick={onBack}
          style={{
            color: "rgba(255,255,255,0.85)",
            fontFamily: "var(--font-body)",
            fontSize: 13,
            letterSpacing: 1.5,
            marginBottom: 12,
            padding: "4px 0",
          }}
        >
          ← Volver al resultado
        </button>

        <p
          className="t-display uppercase"
          style={{
            color: "rgba(255,255,255,0.85)",
            fontSize: 12,
            letterSpacing: 4,
            margin: 0,
          }}
        >
          RECETA · {archetype.name.toUpperCase()}
        </p>
        <h1
          className="t-display"
          style={{
            fontSize: 38,
            lineHeight: 1,
            fontWeight: 400,
            margin: "8px 0 12px",
            letterSpacing: 1,
            textShadow: "2px 2px 0 rgba(0,0,0,0.3)",
          }}
        >
          {recipe.name.toUpperCase()}
        </h1>

        <div style={{ display: "flex", gap: 8 }}>
          <Pill>{recipe.tiempo}</Pill>
          <Pill>{recipe.porciones}</Pill>
        </div>

        <img
          src={archetype.vitroleroImage}
          alt={recipe.name}
          style={{
            position: "absolute",
            right: -30,
            top: -8,
            height: 180,
            opacity: 0.25,
            pointerEvents: "none",
            filter: "drop-shadow(0 8px 20px rgba(0,0,0,0.3))",
          }}
        />
      </div>

      {/* Imagen producto centrada */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          padding: "18px 0 6px",
        }}
      >
        <img
          src={archetype.vitroleroImage}
          alt={recipe.name}
          style={{
            height: 220,
            maxWidth: "70%",
            objectFit: "contain",
            filter: "drop-shadow(0 18px 28px rgba(0,0,0,0.18))",
          }}
        />
      </div>

      {/* Ingredientes */}
      <div style={{ padding: "12px 22px 0" }}>
        <h2
          className="t-display"
          style={{
            color: c.primary,
            fontSize: 22,
            letterSpacing: 2,
            margin: "20px 0 12px",
          }}
        >
          INGREDIENTES
        </h2>
        <ul
          style={{
            listStyle: "none",
            display: "flex",
            flexDirection: "column",
            gap: 8,
          }}
        >
          {recipe.ingredientes.map((ing, i) => (
            <li
              key={i}
              style={{
                display: "flex",
                gap: 12,
                fontFamily: "var(--font-body)",
                fontSize: 14.5,
                lineHeight: 1.5,
                color: "rgba(14,14,14,0.85)",
              }}
            >
              <span
                style={{
                  flexShrink: 0,
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: c.primary,
                  marginTop: 8,
                }}
              />
              {ing}
            </li>
          ))}
        </ul>
      </div>

      {/* Pasos */}
      <div style={{ padding: "0 22px" }}>
        <h2
          className="t-display"
          style={{
            color: c.primary,
            fontSize: 22,
            letterSpacing: 2,
            margin: "26px 0 14px",
          }}
        >
          PREPARACIÓN
        </h2>
        <ol style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 14 }}>
          {recipe.pasos.map((paso, i) => (
            <li
              key={i}
              style={{
                display: "flex",
                gap: 14,
                alignItems: "flex-start",
              }}
            >
              <span
                style={{
                  flexShrink: 0,
                  width: 32,
                  height: 32,
                  borderRadius: "50%",
                  background: c.primary,
                  color: c.text,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "var(--font-display)",
                  fontSize: 18,
                }}
              >
                {i + 1}
              </span>
              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: 14.5,
                  lineHeight: 1.55,
                  color: "rgba(14,14,14,0.88)",
                  paddingTop: 4,
                  fontWeight: 300,
                }}
              >
                {paso}
              </p>
            </li>
          ))}
        </ol>
      </div>

      {/* Tip */}
      <div style={{ padding: "26px 22px 40px" }}>
        <div
          style={{
            background: c.light,
            borderLeft: `4px solid ${c.primary}`,
            borderRadius: "var(--radius-sm)",
            padding: "16px 18px",
          }}
        >
          <p
            className="t-display"
            style={{
              color: c.dark,
              fontSize: 14,
              letterSpacing: 3,
              margin: "0 0 8px",
            }}
          >
            ★ TIP DEL ARTESANO
          </p>
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: 14,
              lineHeight: 1.55,
              color: "rgba(14,14,14,0.88)",
              fontWeight: 300,
            }}
          >
            {recipe.tip}
          </p>
        </div>
      </div>
    </section>
  );
}

function Pill({ children }) {
  return (
    <span
      style={{
        display: "inline-block",
        padding: "6px 12px",
        borderRadius: 999,
        background: "rgba(255,255,255,0.18)",
        border: "1px solid rgba(255,255,255,0.25)",
        color: "#fff",
        fontFamily: "var(--font-body)",
        fontSize: 12,
        letterSpacing: 1.2,
      }}
    >
      {children}
    </span>
  );
}
