// Barra de progreso del quiz. Recibe current y total.

export default function ProgressBar({ current, total }) {
  const pct = Math.max(0, Math.min(100, (current / total) * 100));
  return (
    <div
      style={{
        width: "100%",
        height: 3,
        background: "rgba(255,255,255,0.15)",
        overflow: "hidden",
      }}
      aria-label={`Pregunta ${current} de ${total}`}
    >
      <div
        style={{
          height: "100%",
          width: `${pct}%`,
          background: "var(--indio-oro)",
          transition: "width 0.4s ease",
        }}
      />
    </div>
  );
}
