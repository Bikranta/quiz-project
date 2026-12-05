"use client";

import { useState } from "react";
import Welcome from "./components/Welcome";
import Question from "./components/Question";
import Results from "./components/Results";
import { questions, type PersonalityId } from "./quiz-data";
import { scoreQuiz } from "./scoring";

type Stage = "welcome" | "quiz" | "results";

export default function Home() {
  const [stage, setStage] = useState<Stage>("welcome");
  const [answers, setAnswers] = useState<PersonalityId[]>([]);

  function start() {
    setAnswers([]);
    setStage("quiz");
  }

  function answer(personality: PersonalityId) {
    const next = [...answers, personality];
    setAnswers(next);
    if (next.length >= questions.length) setStage("results");
  }

  // Step back one screen: results → last question, question → previous question,
  // first question → welcome. The undone answer is removed so it can be re-picked.
  function back() {
    if (answers.length === 0) {
      setStage("welcome");
      return;
    }
    setAnswers(answers.slice(0, -1));
    setStage("quiz");
  }

  return (
    <main className="flex flex-1 items-center justify-center px-4 py-8 sm:py-12">
      <div className="w-full max-w-xl rounded-3xl bg-card px-6 py-9 shadow-[0_20px_50px_rgba(92,58,30,0.18),0_2px_6px_rgba(92,58,30,0.08)] sm:px-10 sm:py-11">
        <div className="mb-6 flex min-h-9 items-center justify-between gap-4">
          {stage !== "welcome" ? (
            <button
              onClick={back}
              aria-label="Go back"
              className="-ml-2 flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold text-muted transition hover:bg-latte hover:text-coffee"
            >
              <span aria-hidden className="text-base leading-none">←</span> Back
            </button>
          ) : (
            <span />
          )}
          <p className="font-serif text-sm tracking-wider text-forest">☕ BASECAMP COFFEE</p>
        </div>

        {stage === "welcome" && <Welcome questionCount={questions.length} onStart={start} />}

        {stage === "quiz" && (
          <Question
            question={questions[answers.length]}
            index={answers.length}
            total={questions.length}
            onAnswer={answer}
          />
        )}

        {stage === "results" && <Results result={scoreQuiz(answers)} onRestart={start} />}
      </div>
    </main>
  );
}
