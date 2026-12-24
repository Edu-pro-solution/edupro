import React from "react";
export default function Start({
  currentQuestion,
  answer,
  handleSelectOption,
  exam,
  rich,
}) {
  return (
    <div className="question-panel">
      <h3 className="question-box">{rich(currentQuestion.Question)}</h3>
      <div className="options">
        {currentQuestion.Options.map((opt) => {
          const chosen = answer === opt.Key;
          return (
            <label
              key={opt.Key}
              className={
                "option " +
                (!exam && opt.Key === currentQuestion.Answer
                  ? "right"
                  : chosen
                    ? exam
                      ? "selected"
                      : "wrong"
                    : "")
              }
            >
              {exam && (
                <input
                  type="radio"
                  name="answer"
                  checked={chosen}
                  onChange={() => handleSelectOption(opt.Key)}
                />
              )}
              <strong>{opt.Key}</strong>
              {rich(opt.Value)}
            </label>
          );
        })}
      </div>
    </div>
  );
}
