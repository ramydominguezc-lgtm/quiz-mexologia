// Máquina de estados de la app. Controla la pantalla actual y los datos compartidos.

import { useState } from "react";
import Landing from "./screens/Landing.jsx";
import Quiz from "./screens/Quiz.jsx";
import Loading from "./screens/Loading.jsx";
import Result from "./screens/Result.jsx";
import Recipe from "./screens/Recipe.jsx";
import { ARCHETYPES } from "./data/archetypes.js";
import { classify } from "./utils/classifier.js";

const SCREENS = {
  LANDING: "landing",
  QUIZ: "quiz",
  LOADING: "loading",
  RESULT: "result",
  RECIPE: "recipe",
};

export default function App() {
  const [screen, setScreen] = useState(SCREENS.LANDING);
  const [, setAnswers] = useState({});
  const [archetypeKey, setArchetypeKey] = useState(null);

  function startQuiz() {
    setAnswers({});
    setArchetypeKey(null);
    setScreen(SCREENS.QUIZ);
  }

  function completeQuiz(finalAnswers) {
    setAnswers(finalAnswers);
    const key = classify(finalAnswers);
    setArchetypeKey(key);
    setScreen(SCREENS.LOADING);
  }

  const archetype = archetypeKey ? ARCHETYPES[archetypeKey] : null;

  return (
    <main key={screen} className="anim-fade-in">
      {screen === SCREENS.LANDING && <Landing onStart={startQuiz} />}
      {screen === SCREENS.QUIZ && <Quiz onComplete={completeQuiz} />}
      {screen === SCREENS.LOADING && (
        <Loading onDone={() => setScreen(SCREENS.RESULT)} />
      )}
      {screen === SCREENS.RESULT && archetype && (
        <Result
          archetype={archetype}
          onSeeRecipe={() => setScreen(SCREENS.RECIPE)}
          onRestart={() => setScreen(SCREENS.LANDING)}
        />
      )}
      {screen === SCREENS.RECIPE && archetype && (
        <Recipe
          archetype={archetype}
          onBack={() => setScreen(SCREENS.RESULT)}
        />
      )}
    </main>
  );
}
