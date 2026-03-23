"use client";
import React, { useState, useEffect } from "react";
import QuizCard from "./components/QuizCard";
import questionsData from "../Data/Tle/physique/lecon4.json";
import style from "../app/styles/home.module.css";
import { formaterTexteMath } from "../app/hooks/useFonction"

export default function QuizPage() {
  const [resetKey, setResetKey] = useState(0);
  const [questionsChoosen, setQuestionsChoosen] = useState([]);
  const [score, setScore] = useState({ correct: 0, total: 0 });
  const NOMBRE_QUESTION = 10;

  useEffect(() => {
    const shuffleQuestions = () => {
      const shuffled = [...questionsData.questions]
        .sort(() => 0.5 - Math.random())
        .slice(0, NOMBRE_QUESTION);
      setQuestionsChoosen(shuffled);
      setScore({ correct: 0, total: 0 });
    };
    shuffleQuestions();
  }, [resetKey]);

  const handleAnswer = (isCorrect) => {
    setScore((prev) => ({
      correct: prev.correct + (isCorrect ? 1 : 0),
      total: prev.total + 1,
    }));
  };

  const handleReset = () => {
    setResetKey((prev) => prev + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const progressPercent = score.total > 0 ? (score.correct / score.total) * 100 : 0;
  const quizComplete =
    questionsChoosen.length > 0 && score.total >= questionsChoosen.length;

  return (
    <div className={style.mainWrapper}>
      <div className={style.ambient} aria-hidden />
      <div className={style.container}>
        <header className={style.header}>
          <span className={style.unitTag}>{questionsData.metadata.unite} : {questionsData.metadata.lecon}</span>
          <h1 className={style.title}>{formaterTexteMath(questionsData.metadata.titre)}</h1>
          <p className={style.subtitle}>{questionsData.metadata.description}</p>
        </header>

        {score.total > 0 && (
          <div className={style.scoreBarContainer}>
            <div className={style.scoreBarRow}>
              <span className={style.scoreLabel}>Précision</span>
              <span className={style.scoreValue}>
                {Math.round(progressPercent)}&nbsp;%
              </span>
            </div>
            <div className={style.scoreBar}>
              <div
                className={style.scoreFill}
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <p className={style.scoreText}>
              {score.correct} bonne{score.correct !== 1 ? "s" : ""} réponse
              {score.correct !== 1 ? "s" : ""} sur {score.total}
            </p>
          </div>
        )}

        {quizComplete && (
          <div
            className={
              score.correct === questionsChoosen.length
                ? style.resultBanner + " " + style.resultPerfect
                : style.resultBanner + " " + style.resultDone
            }
            role="status"
          >
            <p className={style.resultTitle}>
              {score.correct === questionsChoosen.length
                ? "Bravo — sans faute !"
                : "Quiz terminé"}
            </p>
            <p className={style.resultSub}>
              Résultat : {score.correct} / {questionsChoosen.length}
            </p>
          </div>
        )}

        <div key={resetKey} className={style.quizList}>
          {questionsChoosen.map((q, idx) => (
            <QuizCard
              key={idx}
              questionData={q}
              onAnswer={handleAnswer}
              questionIndex={idx}
              total={questionsChoosen.length}
            />
          ))}
        </div>

        <button type="button" onClick={handleReset} className={style.reinitBtn}>
          <span className={style.reinitIcon} aria-hidden>
            ↻
          </span>
          Recommencer le quiz
        </button>
      </div>
    </div>
  );
}