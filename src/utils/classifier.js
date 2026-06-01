// Clasificador del quiz. Cuenta respuestas A/B/C/D y aplica desempate calibrado.

const TIEBREAKS = {
  // Reglas calibradas por potencial de conversión y viralidad
  AB: "A", BA: "A",   // A gana → mayor arraigo cultural con la marca
  AC: "C", CA: "C",   // C gana → mayor viralidad festival/redes
  AD: "D", DA: "D",   // D gana → mayor ticket promedio Pack Mexo premium
  BC: "C", CB: "C",   // C gana → mayor actividad digital
  BD: "D", DB: "D",   // D gana → mayor frecuencia on-trade
  CD: "C", DC: "C",   // C gana → mayor sharability del resultado
};

export function classify(answers) {
  const count = { A: 0, B: 0, C: 0, D: 0 };
  Object.values(answers).forEach((ans) => {
    if (count[ans] !== undefined) count[ans]++;
  });

  const max = Math.max(...Object.values(count));
  const winners = Object.entries(count)
    .filter(([, v]) => v === max)
    .map(([k]) => k);

  if (winners.length === 1) return winners[0];

  if (winners.length === 2) {
    const key = winners.sort().join("");
    return TIEBREAKS[key] || winners[0];
  }

  // Triple o cuádruple empate → C (mayor sharability)
  return "C";
}

export function getAnswerCounts(answers) {
  const count = { A: 0, B: 0, C: 0, D: 0 };
  Object.values(answers).forEach((ans) => {
    if (count[ans] !== undefined) count[ans]++;
  });
  return count;
}
