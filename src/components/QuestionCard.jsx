// Bloque pregunta + opciones. Maneja selección y avanza automáticamente.

import { useState, useEffect } from "react";
import OptionButton from "./OptionButton.jsx";

export default function QuestionCard({ question, onAnswer }) {
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    setSelected(null);
  }, [question.id]);

  function handleSelect(id) {
    if (selected) return;
    setSelected(id);
    // pequeña espera para que el usuario vea su selección antes de avanzar
    setTimeout(() => onAnswer(id), 450);
  }

  return (
    <div
      key={question.id}
      className="anim-slide-in"
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 24,
        padding: "0 20px",
      }}
    >
      <div className="anim-fade-up" style={{ textAlign: "left" }}>
        <p
          className="t-display uppercase"
          style={{
            color: "var(--indio-oro)",
            fontSize: 14,
            letterSpacing: 2,
            marginBottom: 6,
          }}
        >
          Pregunta {question.id} / 6
        </p>
        <h2
          className="t-display"
          style={{
            color: "var(--indio-blanco)",
            fontSize: 32,
            lineHeight: 1.05,
            fontWeight: 400,
            letterSpacing: 0.5,
          }}
        >
          {question.text}
        </h2>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {question.options.map((opt, i) => (
          <OptionButton
            key={opt.id}
            option={opt}
            selected={selected === opt.id}
            disabled={!!selected}
            onSelect={handleSelect}
            index={i}
          />
        ))}
      </div>
    </div>
  );
}
