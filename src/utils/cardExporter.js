// Exporta la tarjeta de resultado como PNG usando html2canvas
// y la comparte vía Web Share API con fallback de descarga.

import html2canvas from "html2canvas";

async function captureElement(elementId) {
  const element = document.getElementById(elementId);
  if (!element) throw new Error(`Elemento #${elementId} no encontrado`);

  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    backgroundColor: null,
    width: 360,
    height: 640,
    logging: false,
  });

  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), "image/png", 1.0);
  });
}

export async function shareCard(elementId, archetype) {
  try {
    const blob = await captureElement(elementId);
    const file = new File([blob], `mexo-${archetype.id}.png`, {
      type: "image/png",
    });

    const shareText = `Soy ${archetype.name} — ${archetype.tagline}\n¿Cuál Mexología eres tú? ${archetype.hashtag} #QuéMexoEres`;
    const shareUrl = window.location.origin;

    if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({
        files: [file],
        title: "¿Qué Mexología Eres?",
        text: shareText,
        url: shareUrl,
      });
      return { ok: true, method: "native" };
    }

    if (navigator.share) {
      await navigator.share({
        title: "¿Qué Mexología Eres?",
        text: shareText,
        url: shareUrl,
      });
      return { ok: true, method: "text-only" };
    }

    // Fallback: descarga directa del PNG
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `mexo-${archetype.id}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    return { ok: true, method: "download" };
  } catch (err) {
    if (err.name === "AbortError") return { ok: false, method: "cancelled" };
    console.error("Share error:", err);
    return { ok: false, error: err };
  }
}

export async function shareLink(archetype) {
  const shareText = `Descubrí que soy ${archetype.name}. ¿Cuál Mexología eres tú? Haz el quiz #QuéMexoEres`;
  const shareUrl = window.location.origin;

  try {
    if (navigator.share) {
      await navigator.share({
        title: "¿Qué Mexología Eres?",
        text: shareText,
        url: shareUrl,
      });
      return { ok: true };
    }
    await navigator.clipboard.writeText(`${shareText} → ${shareUrl}`);
    return { ok: true, method: "clipboard" };
  } catch (err) {
    if (err.name === "AbortError") return { ok: false, method: "cancelled" };
    console.error("Share link error:", err);
    return { ok: false, error: err };
  }
}
