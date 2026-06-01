// Pantalla del quiz. Muestra una pregunta a la vez con avance automático.

import { useState } from "react";
import { QUESTIONS } from "../data/questions.js";
import QuestionCard from "../components/QuestionCard.jsx";
import ProgressBar from "../components/ProgressBar.jsx";

export default function Quiz({ onComplete }) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({});

  const current = QUESTIONS[index];

  function handleAnswer(optionId) {
    const next = { ...answers, [current.id]: optionId };
    setAnswers(next);
    if (index + 1 < QUESTIONS.length) {
      setIndex((i) => i + 1);
    } else {
      onComplete(next);
    }
  }

  return (
    <section
      style={{
        minHeight: "100dvh",
        background: "var(--indio-negro)",
        color: "var(--indio-blanco)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Header fijo */}
      <header
        style={{
          padding: "18px 20px 12px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <span
          className="t-display"
          style={{
            color: "var(--indio-oro)",
            fontSize: 16,
            letterSpacing: 3,
          }}
        >
          INDIO MEXOLOGÍA
        </span>
        <span
          style={{
            color: "rgba(255,255,255,0.6)",
            fontFamily: "var(--font-body)",
            fontSize: 13,
            letterSpacing: 1,
          }}
        >
          {index + 1} / {QUESTIONS.length}
        </span>
      </header>

      <ProgressBar current={index + 1} total={QUESTIONS.length} />

      {/* Cuerpo */}
      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          padding: "32px 0 40px",
        }}
      >
        <QuestionCard
          question={current}
          onAnswer={handleAnswer}
        />
      </div>
    </section>
  );
}
