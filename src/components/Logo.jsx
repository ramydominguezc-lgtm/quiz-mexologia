// Logo Indio Mexología. Usa los PNG oficiales del branding.
// variant: "blanco" (sobre fondo oscuro) | "verde" (sobre fondo claro)

export default function Logo({ variant = "blanco", size = 120, style }) {
  const src =
    variant === "verde"
      ? "/brand/logo-mexologia-verde.png"
      : "/brand/logo-mexologia-blanco.png";

  return (
    <img
      src={src}
      alt="Indio Mexología"
      style={{
        width: size,
        height: "auto",
        display: "block",
        ...style,
      }}
    />
  );
}
