import React from "react";
export default function PracticeExam({
  timed,
  enable,
  minutes,
  time,
  primary,
  setup,
}) {
  return (
    <>
      <h1>Practice Exam</h1>
      <div className="practice">
        <div>
          <section>
            <div className="paper">📝</div>
            <p>
              Take a practice test with your preferred subjects, exam year and
              timer settings.
            </p>
          </section>{" "}
          <h2>Set practice mode</h2>
          <section>
            <label className="check">
              <input
                type="checkbox"
                checked={timed}
                onChange={(e) => enable(e.target.checked)}
              />
              With Timer
            </label>
            {timed && (
              <div className="clock">
                {["Hours", "Minutes"].map((l, i) => (
                  <label key={l}>
                    {l}
                    <select
                      value={i ? minutes % 60 : Math.floor(minutes / 60)}
                      onChange={(e) =>
                        time(
                          i
                            ? minutes - (minutes % 60) + Number(e.target.value)
                            : 60 * Number(e.target.value) + (minutes % 60),
                        )
                      }
                    >
                      {Array.from({ length: i ? 60 : 6 }, (_, n) => (
                        <option key={n} value={n}>
                          {String(n).padStart(2, "0")}
                        </option>
                      ))}
                    </select>
                  </label>
                ))}
              </div>
            )}
            {timed && !minutes && <p>Choose at least one minute.</p>}
          </section>
        </div>
        <section>
          <h2>💡 Select practice type</h2>
          <label>
            Select exam type
            <select>
              <option>Objectives</option>
            </select>
          </label>
          <p>Choose your subjects and practise with a mix of questions.</p>{" "}
          {primary("Practice by Subject", () => setup(false))}
          <p>Select a subject and a past examination year.</p>{" "}
          {primary("Practice by Year", () => setup(true))}
        </section>
      </div>
    </>
  );
}
