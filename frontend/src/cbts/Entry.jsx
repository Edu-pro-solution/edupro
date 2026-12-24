import React, { useState, useEffect, useRef } from "react";
import {
  cap,
  settingsOutline,
  documentTextOutline,
  addCircle,
  chevronDownOutline,
  homeOutline,
  bookOutline,
  statsChartOutline,
  chevronForward,
  arrowBack,
  personOutline,
  timeOutline,
  bookmarkOutline,
  bookmark,
} from "./assets";

import {
  subjects,
  questions,
  ids,
  years,
  loadManifest,
  loadSubjectQuestions,
  loadAllQuestions,
} from "./utils/jambData";
import Topic from "./pages/Topic";
import Start from "./pages/Start";
import PracticeExam from "./pages/PracticeExam";

import { Access, Activate } from "./Access";
import { activated, restore, preload } from "./utils/jambData";
const size = (r) => (r?.trial ? 5 : 50);
const all = "Wounds to Wings";

const rich = (html) => (
  <span
    className="rich"
    dir="auto"
    dangerouslySetInnerHTML={{ __html: html }}
  />
);
function marks(r, n) {
  return (
    r.list
      .slice(n * size(r), (n + 1) * size(r))
      .filter((i) => r.a[i] === questions[i].Answer).length * 2
  );
}

const icon = (i) => (
    <span
      className="glyph"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: i }}
    />
  ),
  percent = (r) => Math.round((100 * r.score) / r.list.length);
const prefix = "edupro-v4:";
const read = (key, d) =>
  JSON.parse(localStorage.getItem(prefix + key) ?? "null") ?? d;
function useSaved(k, d) {
  const [v, set] = useState(() => read(k, d));
  return [
    v,
    (x) => {
      localStorage.setItem(prefix + k, JSON.stringify(x));
      set(x);
    },
  ];
}
function Root() {
  return (
    <Access>
      {(student, logout) => (
        <Session key={student.id} {...{ student, logout }} />
      )}
    </Access>
  );
}
function Session({ student, logout }) {
  const [state, set] = useState("loading");
  useEffect(() => {
    const run = read("run:" + student.id, null);
    if (!run || (!activated && !run.trial)) {
      set("ready");
      return;
    }
    restore(run.list)
      .then(() => set("ready"))
      .catch(() => set("error"));
  }, []);
  if (state === "loading")
    return <div className="loading">Opening your saved test…</div>;
  if (state === "error")
    return (
      <div className="loading">
        Unable to open your saved test.
        <button onClick={() => window.location.reload()}>Retry</button>
        <button onClick={logout}>Log out</button>
      </div>
    );
  return <CbtApp {...{ student, logout }} />;
}
function CbtApp({ student, logout }) {
  const main = useRef(null);
  const name = student.name;
  const [active, allow] = useState(activated),
    [origin, from] = useState("Home");
  const activate = () => {
    if (page !== "Activate") {
      from(page);
      go("Activate");
    }
  };

  const [storedRun, setRun] = useSaved("run:" + student.id, null),
    [history, record] = useSaved("results:" + student.id, []);
  const run = active || storedRun?.trial ? storedRun : null;
  const [page, show] = useState("Home"),
    [topic, pick] = useState(all),
    [selected, select] = useState([]),
    [minutes, time] = useState(120);
  const [saved, saveIds] = useSaved("saved:" + student.id, []),
    [notes, note] = useSaved("notes:" + student.id, "");
  const [yearMode, byYear] = useState(false),
    [year, setYear] = useState(""),
    [query, find] = useState(""),
    [calc, toggle] = useState(false),
    [timed, enable] = useState(true);
  const [focus, setFocus] = useState({}),
    [busy, wait] = useState(false),
    [error, fail] = useState("");
  useEffect(() => {
    if (page === "Setup")
      for (const t of selected) preload(t, focus[t], yearMode ? year : "");
  }, [page, selected, focus, year, yearMode, active]);
  async function unlock() {
    allow(true);
    if (!run?.trial || !run.subjects) {
      go("Home");
      return;
    }
    await prepare(async () => {
      const blocks = await Promise.all(
        run.subjects.map(async (t, i) => {
          const first = run.list.slice(i * 5, i * 5 + 5);
          const extra = await loadSubjectQuestions(t, [], 50);
          return first
            .concat(extra.filter((k) => !first.includes(k)))
            .slice(0, 50);
        }),
      );
      if (run.end && Date.now() >= run.end) return;
      setRun({
        ...run,
        trial: false,
        list: blocks.flat(),
        pos: Math.floor(run.pos / 5) * 50 + (run.pos % 5),
      });
      go(origin === "Exam" ? "Exam" : "Home");
    });
  }

  async function prepare(work) {
    if (busy) return;
    wait(true);
    fail("");
    try {
      await work();
    } catch (e) {
      console.error(e);
      fail("Could not open this paper. Check your selection and browser storage.");
    } finally {
      wait(false);
    }
  }

  const setup = (y) => {
    setFocus({});
    byYear(y);
    select([]);
    find("");
    setYear("");
    go("Setup");
  };
  const hour = new Date().getHours();

  const [index, move] = useState(0),
    [result, view] = useState(history[0]),
    [now, tick] = useState(Date.now()),
    [filter, search] = useState("");
  const go = (p) => {
    open("");
    fail("");
    toggle(false);
    show(p);
    main.current?.scrollTo(0, 0);
  };
  const back = () =>
    go(
      {
        Setup: "Practice",
        Activate: origin,
        Replace: "Setup",
        Review: "Score",
        Score: "Results",
        Submit: "Exam",
        Read: "Study",
      }[page] || "Home",
    );

  function start() {
    if (!selected.length || selected.length > 4) return;
    if (run && page !== "Replace") return go("Replace");
    prepare(async () => {
      const groups = await Promise.all(
        selected.map((t) =>
          loadSubjectQuestions(t, focus[t], 50, yearMode ? year : ""),
        ),
      );
      const list = groups.flat();
      localStorage.setItem(
        prefix + "examConfig",
        JSON.stringify({
          subjects: Object.fromEntries(
            selected.map((t) => [
              t,
              { enabled: true, selectedTopics: focus[t] || [] },
            ]),
          ),
        }),
      );

      const t = Date.now();
      tick(t);
      setRun({
        topic: selected.join(" · ") + (yearMode ? " · " + year : ""),
        subjects: yearMode ? undefined : selected,
        trial: !active,

        list,

        a: {},
        flags: {},
        pos: 0,
        end: timed ? t + minutes * 60000 : null,
      });
      go("Exam");
    });
  }
  function finish() {
    const r = {
      ...run,
      date: Date.now(),
      score: run.list.filter((i) => run.a[i] === questions[i].Answer).length,
    };
    record([r, ...history].slice(0, 100));
    setRun(null);
    view(r);
    go("Score");
  }
  useEffect(() => {
    if (!run?.end) return;
    function check() {
      const n = Date.now();
      tick(n);
      if (n >= run.end) finish();
    }
    const timer = setInterval(check, 500);
    document.addEventListener("visibilitychange", check);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", check);
    };
  }, [run]);
  const left = Math.max(0, Math.ceil((run?.end - now) / 1000));
  const avg = history.length
    ? Math.round(history.reduce((a, r) => a + percent(r), 0) / history.length) +
      "%"
    : "—";
  const primary = (label, fn) => (
    <button className="action" onClick={fn}>
      {label}
    </button>
  );
  const row = (label, sub, fn, lead) => (
    <button className="row" onClick={fn}>
      <b>{lead}</b>
      <span>
        {label}
        <small>{sub}</small>
      </span>
      {icon(chevronForward)}
    </button>
  );
  const results = history.map((r, i) => (
    <div key={r.date}>
      {row(
        r.topic,
        new Date(r.date).toLocaleString(),

        () =>
          prepare(async () => {
            await restore(r.list);
            view(r);
            go("Score");
          }),

        r.subjects
          ? r.trial
            ? r.score + " / " + r.list.length
            : r.score * 2 + "/" + r.subjects.length * 100
          : percent(r) + "%",
      )}
    </div>
  ));
  const stats = (
    <section className="stats">
      {[
        [history.length, "Tests"],
        [avg, "Average"],
        [history.reduce((a, r) => a + Object.keys(r.a).length, 0), "Answered"],
      ].map(([v, k]) => (
        <div key={k}>
          {v}
          <small>{k}</small>
        </div>
      ))}
    </section>
  );
  const exam = page === "Exam",
    review = page === "Review",
    reading = page === "Read";
  const session = review ? result : run,
    list = reading
      ? (topic === "Saved Questions" ? saved : ids(topic)).filter((i) =>
          questions[i].Question.replace(/<[^>]*>/g, "")
            .toLowerCase()
            .includes(filter.toLowerCase()),
        )
      : session?.list;
  const pos = exam ? run.pos : index,
    id = list?.[pos],
    q = questions[id],
    answered = Object.keys(run?.a || {}).length;
  const width = size(session);
  const jump = (n) => {
    if (exam) setRun({ ...run, pos: n });
    else move(n);
    main.current.scrollTo(0, 0);
  };
  const tabs = ["Home", "Study", "Results"];
  const [large, scale] = useSaved("large:" + student.id, false);
  const [panel, open] = useState("");
  const [reports, report] = useSaved("reports:" + student.id, {});
  const clock = run?.end
    ? [Math.floor(left / 3600), Math.floor(left / 60) % 60, left % 60]
        .map((v) => String(v).padStart(2, "0"))
        .join(":")
    : "Untimed";
  const user = (
    <button className="user" onClick={() => go("Profiles")}>
      <i>{name[0].toUpperCase()}</i>
      <b>{name}</b>
      {icon(chevronDownOutline)}
    </button>
  );

  return (
    <div className="frame">
      <div className={"shell " + page + (large ? " large" : "")}>
        <aside>
          {exam ? (
            <>
              <section>
                <small>Current user</small>
                {user}
                <button className="leave" onClick={() => go("Home")}>
                  Save & exit
                </button>
              </section>
              <section className="timer">
                <small>Time left</small>
                <b>{clock}</b>
              </section>
              <section className="actions">
                <button
                  onClick={() =>
                    saveIds(
                      saved.includes(id)
                        ? saved.filter((x) => x !== id)
                        : [id, ...saved],
                    )
                  }
                >
                  {saved.includes(id) ? "✓ Saved" : "+ Save Question"}
                </button>
                <button onClick={() => open(panel === "saved" ? "" : "saved")}>
                  📌 Saved ({saved.length})
                </button>
                {panel === "saved" && (
                  <div className="saved">
                    {saved
                      .filter((x) => list.includes(x))
                      .map((x) => (
                        <button key={x} onClick={() => jump(list.indexOf(x))}>
                          Question {list.indexOf(x) + 1}
                        </button>
                      ))}
                    <small>All saved items are on Home.</small>
                  </div>
                )}
                <button onClick={() => toggle(!calc)}>🧮 Calculator</button>
                <button
                  onClick={() => open(panel === "report" ? "" : "report")}
                >
                  ⚠️ Report Error
                </button>
                {panel === "report" && (
                  <>
                    <textarea
                      placeholder="Describe the issue"
                      value={reports[id] || ""}
                      onChange={(e) =>
                        report({ ...reports, [id]: e.target.value })
                      }
                    />
                    <small>Saved locally in Notes</small>
                  </>
                )}
              </section>
              <button className="send" onClick={() => go("Submit")}>
                Submit test
              </button>
            </>
          ) : (
            <>
              {user}
              {[
                ["Home", homeOutline],
                ["Notes", documentTextOutline],
                ["Settings", settingsOutline],
                ["Profiles", addCircle],
              ].map(([t, ic]) => (
                <button
                  key={t}
                  onClick={() => go(t)}
                  className={page === t || t === "Profiles" ? "highlight" : ""}
                >
                  {icon(ic)}
                  {t === "Profiles" ? (
                    <span>
                      My account
                      <small>{active ? "Activated" : "Free practice"}</small>
                    </span>
                  ) : (
                    t
                  )}
                </button>
              ))}
              {!active && page !== "Activate" && (
                <button className="unlock" onClick={activate}>
                  Activate App
                </button>
              )}
              {run && <button onClick={() => go("Exam")}>Resume test</button>}
            </>
          )}
        </aside>
        <div className="workspace">
          <header>
            {tabs.includes(page) ? (
              <strong>
                <img src={cap} alt="" />
                EDU PRO
              </strong>
            ) : (
              <button onClick={back}>
                {icon(arrowBack)}{" "}
                {exam ? "Save & exit" : page === "Submit" ? "Continue" : "Back"}
              </button>
            )}
            {exam ? (
              <b>
                {icon(timeOutline)}{" "}
                {run.end
                  ? [
                      Math.floor(left / 3600),
                      Math.floor(left / 60) % 60,
                      left % 60,
                    ]
                      .map((v) => String(v).padStart(2, "0"))
                      .join(":")
                  : "Untimed"}
              </b>
            ) : (
              <button aria-label="Profiles" onClick={() => go("Profiles")}>
                {icon(personOutline)} {name.slice(0, 14)}
              </button>
            )}
          </header>
          <main ref={main}>
            {busy && (
              <div className="loading" role="status">
                Preparing your questions…
              </div>
            )}
            {error && (
              <div className="warning" role="alert">
                {error}
                <button onClick={() => fail("")}>Dismiss</button>
              </div>
            )}
            {!exam && (
              <div className="top">
                {page === "Home" ? (
                  <span />
                ) : (
                  <button onClick={back}>{icon(arrowBack)} Back</button>
                )}
                <button onClick={logout}>
                  {icon(personOutline)}{" "}
                  {student.id === "guest" ? "Log in or sign up" : "Log out"}
                </button>
              </div>
            )}
            {page === "Settings" && (
              <>
                <h1>Settings</h1>
                <section>
                  <label className="check">
                    <input
                      type="checkbox"
                      checked={large}
                      onChange={() => scale(!large)}
                    />
                    Larger question text
                  </label>
                </section>
              </>
            )}
            {page === "Home" && (
              <>
                <h1>
                  Good{" "}
                  {hour < 12 ? "morning" : hour < 17 ? "afternoon" : "evening"},{" "}
                  {name}
                </h1>
                <p>
                  Practise for UTME, review saved questions or pick up where you
                  left off.
                </p>
                <div className="intro">
                  <button className="solid" onClick={() => go("Practice")}>
                    Get started
                  </button>
                  {active ? (
                    <span>Activated ✓</span>
                  ) : (
                    <button className="unlock" onClick={activate}>
                      Activate App
                    </button>
                  )}
                </div>
                {!active && (
                  <p className="free">
                    Free practice includes five questions per subject.
                  </p>
                )}
                <div className="dashboard">
                  <div>
                    {" "}
                    <h2>Practice tools</h2>
                    <div className="tiles">
                      {[
                        ["📝", "Practice for UTME", "Practice"],
                        ["📖", "Study questions", "Study"],
                        ["🔖", "Saved Questions", "Read"],
                      ].map(([em, label, target]) => (
                        <button
                          key={label}
                          onClick={() => {
                            if (target === "Read") {
                              return prepare(async () => {
                                await restore(saved);
                                search("");
                                move(0);
                                pick("Saved Questions");
                                go("Read");
                              });
                            }
                            go(target);
                          }}
                        >
                          <span aria-hidden="true">{em}</span>
                          {label}
                        </button>
                      ))}
                    </div>
                    {run && (
                      <section>
                        <b>{run.topic}</b>
                        <p>
                          {run.end ? "Your timer is running." : "Saved attempt"}
                        </p>
                        {primary("Resume test", () => go("Exam"))}
                      </section>
                    )}
                    <h2>Study tools</h2>
                    <div className="tiles">
                      <button onClick={() => go("Notes")}>
                        <span>✏️</span>Notes
                      </button>
                      <button onClick={() => go("Results")}>
                        <span>📊</span>Test Results
                      </button>
                      <button onClick={() => go("Settings")}>
                        <span>⚙️</span>Settings
                      </button>
                    </div>
                  </div>
                  <div>
                    <section>
                      <span className="badge">UTME</span>
                      <h2>More from Edupro</h2>
                      <p>Choose a past paper and practise by year.</p>
                      {primary("Practice by Year", () => setup(true))}
                    </section>
                    <section>
                      <h2>Latest test report</h2>
                      {results[0] || (
                        <p>Complete a practice test to see your report.</p>
                      )}
                      {primary("View result history", () => go("Results"))}
                    </section>
                  </div>
                </div>
              </>
            )}
            {page === "Profiles" && (
              <>
                <h1>My account</h1>
                <section>
                  <b>{name}</b>
                  <p>Practice results and notes are saved in this browser.</p>
                  <small>{active ? "Activated" : "Free practice"}</small>
                </section>
                {!active && primary("Activate App", activate)}
                {primary(
                  student.id === "guest" ? "Log in or sign up" : "Log out",
                  logout,
                )}
              </>
            )}
            {page === "Activate" && (
              <>
                <Activate unlock={unlock} />
                {run?.end && (
                  <p className="timerNote">
                    Your exam timer continues during activation.
                  </p>
                )}
              </>
            )}

            {page === "Notes" && (
              <>
                <h1>Notes</h1>
                <textarea
                  placeholder="Write a study note…"
                  value={notes}
                  onChange={(e) => note(e.target.value)}
                />
                <small>Saved on this device</small>
                {Object.entries(reports)
                  .filter(([k, v]) => v)
                  .map(([k, v]) => (
                    <section key={k}>
                      {rich(questions[k]?.Question || k.split("|")[0])}
                      <p>{v}</p>
                    </section>
                  ))}
              </>
            )}
            {page === "Practice" && (
              <PracticeExam
                {...{ timed, enable, minutes, time, primary, setup }}
              />
            )}

            {page === "Setup" && (
              <>
                {!active && (
                  <button className="notice" onClick={activate}>
                    Five free questions per subject. Activate to unlock full
                    tests →
                  </button>
                )}
                <Topic
                  {...{
                    selected,
                    select,
                    query,
                    find,
                    yearMode,
                    setYear,
                    focus,
                    setFocus,
                  }}
                />
              </>
            )}

            {page === "Replace" && (
              <>
                <h1>Start a new test?</h1>
                <p>
                  This replaces your unfinished test in {run.topic}. Your
                  completed results will stay saved.
                </p>
                {primary("Start new test", start)}
                {primary("Resume test", () => go("Exam"))}
              </>
            )}

            {page === "Study" && (
              <>
                <h1>Subject library</h1>
                {!active && (
                  <button className="notice" onClick={activate}>
                    View the free samples or activate all study material →
                  </button>
                )}
                {subjects.map((t, i) => (
                  <div key={t}>
                    {row(
                      t,
                      "",
                      () =>
                        prepare(async () => {
                          await loadAllQuestions(t);
                          search("");
                          pick(t);
                          move(0);
                          go("Read");
                        }),
                      icon(bookOutline),
                    )}
                  </div>
                ))}
              </>
            )}
            {reading && (
              <>
                <h2>{topic}</h2>
                <input
                  type="search"
                  placeholder="Search questions"
                  value={filter}
                  onChange={(e) => {
                    search(e.target.value);
                    move(0);
                  }}
                />
                {!q && (
                  <p>
                    {topic === "Saved Questions" && !saved.length
                      ? "Tap Save Question during a test to collect questions here."
                      : "No matching questions."}
                  </p>
                )}
              </>
            )}
            {(exam || review || reading) && q && (
              <>
                {!reading && session.subjects && (
                  <div className="switch">
                    {session.subjects.map((t, n) => (
                      <button
                        key={t}
                        className={
                          Math.floor(pos / width) === n ? "selected" : ""
                        }
                        onClick={() => jump(n * width)}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                )}
                <div className="split">
                  <b>
                    {reading
                      ? q.Topic
                      : "Question " +
                        ((pos % width) + 1) +
                        " of " +
                        Math.min(width, list.length)}
                  </b>

                  {exam && (
                    <button
                      onClick={() =>
                        setRun({
                          ...run,
                          flags: { ...run.flags, [id]: !run.flags[id] },
                        })
                      }
                    >
                      {icon(run.flags[id] ? bookmark : bookmarkOutline)} Flag
                    </button>
                  )}
                </div>
                {exam && (
                  <>
                    <div className="tools">
                      <button
                        onClick={() =>
                          saveIds(
                            saved.includes(id)
                              ? saved.filter((x) => x !== id)
                              : [id, ...saved],
                          )
                        }
                      >
                        {saved.includes(id) ? "✓ Saved" : "+ Save Question"}
                      </button>
                      <button onClick={() => toggle(!calc)}>Calculator</button>
                    </div>
                    {calc && <Calculator />}
                  </>
                )}

                <Start
                  key={id}
                  currentQuestion={q}
                  answer={reading ? undefined : session.a[id]}
                  exam={exam}
                  rich={rich}
                  handleSelectOption={(key) =>
                    setRun({ ...run, a: { ...run.a, [id]: key } })
                  }
                />

                {!exam && (
                  <section>
                    {review && <p>Your answer: {session.a[id] || "Skipped"}</p>}
                    <b>Correct answer: {q.Answer}</b>
                    <div>{rich(q.Explanation)}</div>
                  </section>
                )}
                <div className="split">
                  <button disabled={!pos} onClick={() => jump(pos - 1)}>
                    ← Previous
                  </button>
                  {pos + 1 < list.length ? (
                    <button className="solid" onClick={() => jump(pos + 1)}>
                      {exam && run.trial && (pos + 1) % 5 === 0
                        ? "Next subject →"
                        : "Next →"}
                    </button>
                  ) : (
                    <button
                      className="solid"
                      onClick={() => (exam ? go("Submit") : back())}
                    >
                      {exam ? "Finish" : "Done"}
                    </button>
                  )}
                </div>
                {exam && (
                  <>
                    <h2>
                      {!active && (
                        <button className="notice" onClick={activate}>
                          Activate to practise beyond five questions →
                        </button>
                      )}
                      {answered} of {list.length} answered
                    </h2>
                    <div className="grid">
                      {list.map((i, n) =>
                        session.subjects &&
                        Math.floor(n / width) !==
                          Math.floor(pos / width) ? null : (
                          <button
                            key={i}
                            className={
                              (run.a[i] ? "selected " : "") +
                              (run.flags[i] ? "flag " : "") +
                              (n === pos ? "current" : "")
                            }
                            onClick={() => jump(n)}
                          >
                            {session.subjects ? (n % width) + 1 : n + 1}
                          </button>
                        ),
                      )}
                    </div>
                    {primary("Submit test", () => go("Submit"))}
                  </>
                )}
              </>
            )}
            {page === "Submit" && (
              <>
                <h1>Submit test?</h1>
                <section>
                  {answered} answered · {run.list.length - answered} skipped ·{" "}
                  {Object.values(run.flags).filter(Boolean).length} flagged
                </section>
                <p>You can review your answers after submitting.</p>
                {primary("Confirm submission", finish)}
                <button onClick={back}>Continue test</button>
              </>
            )}
            {page === "Score" && (
              <>
                <h1>Test result</h1>
                <article>
                  <small>{result.topic}</small>
                  <h1>
                    {result.subjects
                      ? result.trial
                        ? percent(result) + "%"
                        : result.score * 2 + "/" + result.subjects.length * 100
                      : percent(result) + "%"}
                  </h1>
                  {result.score} correct out of {result.list.length}
                </article>
                {result.subjects?.map((t, n) => (
                  <section key={t} className="split">
                    <span>
                      {t}
                      <small>
                        {marks(result, n) / 2} of {size(result)} correct
                      </small>
                    </span>
                    <b>
                      {result.trial
                        ? marks(result, n) / 2 + "/5"
                        : marks(result, n) + "/100"}
                    </b>
                  </section>
                ))}
                {!active && primary("Activate App", activate)}
                {primary("Review answers", () => {
                  move(0);
                  go("Review");
                })}
                <button onClick={() => go("Home")}>Return home</button>
              </>
            )}
            {page === "Results" && (
              <>
                <h1>My results</h1>
                {stats}
                <h2>Test history</h2>
                {history.length ? (
                  results
                ) : (
                  <p>Your completed tests will appear here.</p>
                )}
              </>
            )}
          </main>
          {page === "Setup" && (
            <footer>
              <div className="chosen">
                {selected.length === 0 ? (
                  <small>Choose a subject to begin</small>
                ) : (
                  selected.map((t) => (
                    <button
                      key={t}
                      aria-label={"Remove " + t}
                      onClick={() => select(selected.filter((a) => a !== t))}
                    >
                      {t} ×
                    </button>
                  ))
                )}
              </div>
              {yearMode && selected.length > 0 && (
                <select
                  aria-label="Year"
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                >
                  {years(selected[0]).map((y) => (
                    <option key={y}>{y}</option>
                  ))}
                </select>
              )}
              {timed && !minutes ? (
                <button onClick={back}>Set timer</button>
              ) : (
                <button
                  className="action"
                  disabled={!selected.length || busy}
                  onClick={start}
                >
                  Start Test
                </button>
              )}
            </footer>
          )}
          {tabs.includes(page) && (
            <nav>
              {tabs.map((t, i) => (
                <button
                  key={t}
                  className={page === t ? "active" : ""}
                  onClick={() => go(t)}
                >
                  {icon([homeOutline, bookOutline, statsChartOutline][i])}
                  {t}
                </button>
              ))}
            </nav>
          )}
        </div>
      </div>
    </div>
  );
}
export default function Entry() {
  const [state, setState] = useState("loading");
  const [attempt, retry] = useState(0);
  useEffect(() => {
    let current = true;
    loadManifest().then(
      () => {
        if (current) setState("ready");
      },
      () => {
        if (current) setState("error");
      },
    );
    return () => {
      current = false;
    };
  }, [attempt]);
  if (state === "loading")
    return <div className="loading">Opening EduPro…</div>;
  if (state === "error")
    return (
      <div className="loading">
        Could not open browser storage. Allow site data and retry.
        <button
          onClick={() => {
            setState("loading");
            retry((n) => n + 1);
          }}
        >
          Try again
        </button>
      </div>
    );
  return <Root />;
}
function Calculator() {
  const [value, set] = useState("0"),
    [pending, hold] = useState(null),
    [fresh, reset] = useState(true);
  function press(k) {
    if (k === "C") {
      set("0");
      hold(null);
      reset(true);
      return;
    }
    if (/[0-9.]/.test(k)) {
      let v = fresh || value === "Error" ? "0" : value;
      if (k === "." && v.includes(".")) return;
      set(v === "0" && k !== "." ? k : v + k);
      reset(false);
      return;
    }
    let n = Number(value);
    if (pending && !fresh) {
      const [x, o] = pending;
      n = { "+": x + n, "−": x - n, "×": x * n, "÷": x / n }[o];
    }
    if (!Number.isFinite(n)) {
      set("Error");
      hold(null);
      reset(true);
      return;
    }
    set(String(+n.toPrecision(12)));
    hold(k === "=" ? null : [n, k]);
    reset(true);
  }
  return (
    <section>
      <output>{value}</output>
      <div className="keys">
        {[..."789÷456×123−0.C+="].map((k) => (
          <button key={k} onClick={() => press(k)}>
            {k}
          </button>
        ))}
      </div>
    </section>
  );
}
