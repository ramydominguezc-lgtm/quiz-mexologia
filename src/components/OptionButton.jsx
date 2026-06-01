// Botón de opción de respuesta. Se selecciona y dispara onSelect.

export default function OptionButton({ option, selected, disabled, onSelect, index }) {
  return (
    <button
      type="button"
      onClick={() => !disabled && onSelect(option.id)}
      disabled={disabled}
      className="anim-fade-up"
      style={{
        animationDelay: `${0.1 + index * 0.06}s`,
        width: "100%",
        textAlign: "left",
        padding: "16px 20px",
        background: selected ? "rgba(0,96,64,0.45)" : "rgba(255,255,255,0.06)",
        border: `1.5px solid ${selected ? "var(--indio-oro)" : "rgba(255,255,255,0.15)"}`,
        borderRadius: "var(--radius-md)",
        color: "var(--indio-blanco)",
        fontFamily: "var(--font-body)",
        fontSize: 15,
        fontWeight: 400,
        lineHeight: 1.4,
        letterSpacing: 0.2,
        cursor: disabled ? "default" : "pointer",
        transition: "background var(--transition-fast), border-color var(--transition-fast), transform var(--transition-fast)",
        position: "relative",
        display: "flex",
        alignItems: "flex-start",
        gap: 12,
        transform: selected ? "scale(1.01)" : "scale(1)",
      }}
    >
      <span
        style={{
          flexShrink: 0,
          width: 26,
          height: 26,
          borderRadius: "50%",
          border: `1.5px solid ${selected ? "var(--indio-oro)" : "rgba(255,255,255,0.4)"}`,
          background: selected ? "var(--indio-oro)" : "transparent",
          color: selected ? "var(--indio-negro)" : "var(--indio-blanco)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "var(--font-display)",
          fontSize: 14,
          fontWeight: 700,
          marginTop: 1,
          transition: "all var(--transition-fast)",
        }}
        aria-hidden
      >
        {option.id}
      </span>
      <span style={{ flex: 1, paddingTop: 3 }}>{option.text}</span>
    </button>
  );
}
