"use client";
import React, { useState } from "react";
import style from "../styles/card.module.css";
import { formaterTexteMath } from "../hooks/useFonction";

const LETTERS = ["A", "B", "C", "D", "E"];


export default function QuizCard({ questionData, questionIndex, total, onAnswer }) {
  const { question, options, explication, correct } = questionData;
  const [selected, setSelected] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const pick = (idx) => {
    if (submitted) return;
    setSelected(idx);
    setSubmitted(true);
    onAnswer(idx === correct);
  };

  return (
    <div className={style.card}>

      <div className={style.cardHeader}>
        <span className={style.badge}>
          Question {questionIndex + 1} / {total}
        </span>
        {submitted && (
          <span className={selected === correct ? style.tagOk : style.tagKo}>
            {selected === correct ? "✓ Correct" : "✗ Incorrect"}
          </span>
        )}
      </div>

      <h3 className={style.question}>{formaterTexteMath(question)}</h3>

      <div className={style.options}>
        {options.map((opt, idx) => {
          let cls = style.option;
          if (submitted) {
            if (idx === correct) cls += " " + style.optionCorrect;
            else if (idx === selected) cls += " " + style.optionWrong;
            else cls += " " + style.optionDisabled;
          }
          return (
            <button key={idx} className={cls} onClick={() => pick(idx)} disabled={submitted}>
              <span
                className={style.letter}
                style={submitted && idx === correct ? { background: "#16a34a", color: "#fff", borderColor: "#16a34a" }
                  : submitted && idx === selected && idx !== correct ? { background: "#dc2626", color: "#fff", borderColor: "#dc2626" }
                    : submitted ? {} : {}}
              >{LETTERS[idx]}</span>
              <span className={style.mathText}>{formaterTexteMath(opt)}</span>
            </button>
          );
        })}
      </div>

      {submitted && (
        <div className={style.explanation}>
          <span className={style.explanationLabel}>Explication</span>
          <div className={style.mathText}>{formaterTexteMath(explication)}</div>
        </div>
      )}

    </div>
  );
}