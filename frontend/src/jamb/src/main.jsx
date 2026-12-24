import {settingsOutline,documentTextOutline,addCircle,chevronDownOutline} from "ionicons/icons";
import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { IonApp, IonIcon, IonButton, setupIonicReact } from "@ionic/react";
import {
  homeOutline,
  bookOutline,
  statsChartOutline,
  chevronForward,
  arrowBack,
  personOutline,
  timeOutline,
  bookmarkOutline,
  bookmark,
  checkmarkCircle,
  schoolOutline,
} from "ionicons/icons";
import { App } from "@capacitor/app";
import { Capacitor } from "@capacitor/core";
import "@ionic/react/css/core.css";
import "./style.css";
setupIonicReact({ mode: "md" });
const banks = window.banks,
  subjects = Object.keys(banks),
  all = "Wounds to Wings";
const questions = [],
  pools = {};
for (const name of [all, ...subjects.filter((t) => t !== all)]) {
  pools[name] = banks[name].map((q) => questions.push(q) - 1);
}
const ids = (t) => pools[t];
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
      .slice(n * 50, n * 50 + 50)
      .filter((i) => r.a[i] === questions[i].Answer).length * 2
  );
}
const icon = (i) => <IonIcon icon={i} />,
  percent = (r) => Math.round((100 * r.score) / r.list.length);
const read = (key, d) => JSON.parse(localStorage.getItem(key) ?? "null") ?? d;
function useSaved(k, d) {
  const [v, set] = useState(() => read(k, d));
  return [
    v,
    (x) => {
      localStorage.setItem(k, JSON.stringify(x));
      set(x);
    },
  ];
}
function Root() {
  const [name, choose] = useSaved("current", "Student");
  const [names, save] = useSaved("profiles", ["Student"]);
  return <Mobile key={name} {...{ name, names, choose, save }} />;
}
function Mobile({ name, names, choose, save }) {
  const [run, setRun] = useSaved("run:" + name, null),
    [history, record] = useSaved("results:" + name, []);
  const [page, show] = useState("Home"),
    [topic, pick] = useState(all),
    [selected, select] = useState([]),
    [minutes, time] = useState(120);
  const [saved, saveIds] = useSaved("saved:" + name, []),
    [notes, note] = useSaved("notes:" + name, "");
  const [yearMode, byYear] = useState(false),
    [year, setYear] = useState(""),
    [query, find] = useState(""),
    [calc, toggle] = useState(false),
    [timed, enable] = useState(true);
  const years = (t) =>
    [
      ...new Set(
        ids(t)
          .map((i) => questions[i].source)
          .filter((y) => /^\d{4}$/.test(y)),
      ),
    ]
      .sort()
      .reverse();
  const setup = (y) => {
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
  const go = (p) => {open("");
    toggle(false);
    show(p);
    document.querySelector("main")?.scrollTo(0, 0);
  };
  const back = () =>
    go(
      {
        Setup: "Practice",
        Replace: "Setup",
        Review: "Score",
        Score: "Results",
        Submit: "Exam",
        Read: "Study",
      }[page] || "Home",
    );
  useEffect(() => {
    window.eduBack = () => {
      if (page === "Home") return false;
      back();
      return true;
    };
    if (Capacitor.isNativePlatform()) {
      const sub = App.addListener("backButton", () => {
        if (!window.eduBack()) App.exitApp();
      });
      return () => {
        sub.then((s) => s.remove());
      };
    }
  }, [page]);
  function start() {
    if (!selected.length || selected.length > 4) return;
    if (run && page !== "Replace") return go("Replace");
    const list = selected.flatMap((t) => {
      const list = ids(t).filter(
        (i) => !yearMode || questions[i].source === year,
      );
      for (let i = list.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [list[i], list[j]] = [list[j], list[i]];
      }
      return list.slice(0, 50);
    });
    const t = Date.now();
    tick(t);
    setRun({
      topic: selected.join(" · ") + (yearMode ? " · " + year : ""),
      subjects: yearMode ? undefined : selected,

      list,

      a: {},
      flags: {},
      pos: 0,
      end: timed ? t + minutes * 60000 : null,
    });
    go("Exam");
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
    <IonButton expand="block" onClick={fn}>
      {label}
    </IonButton>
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

        () => {
          view(r);
          go("Score");
        },
        r.subjects
          ? r.score * 2 + "/" + r.subjects.length * 100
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
  const jump = (n) => {
    if (exam) setRun({ ...run, pos: n });
    else move(n);
    document.querySelector("main").scrollTo(0, 0);
  };
const tabs=["Home","Study","Results"]
const [large,scale]=useSaved("large:"+name,false)
const [panel,open]=useState("")
const [reports,report]=useSaved("reports:"+name,{})
const clock=run?.end?[Math.floor(left/3600),Math.floor(left/60)%60,left%60].map(v=>String(v).padStart(2,"0")).join(":"):"Untimed"
const user=<button className="user" onClick={()=>go("Profiles")}><i>{name[0].toUpperCase()}</i><b>{name}</b>{icon(chevronDownOutline)}</button>

  return (
    <IonApp>
<div className={"shell "+page+(large?" large":"")}>
<aside>{exam?<><section><small>Current user</small>{user}<button className="leave" onClick={()=>go("Home")}>Save & exit</button></section>
<section className="timer"><small>Time left</small><b>{clock}</b></section>
<section className="actions"><button onClick={()=>saveIds(saved.includes(id)?saved.filter(x=>x!==id):[id,...saved])}>{saved.includes(id)?"✓ Saved":"+ Save Question"}</button>
<button onClick={()=>open(panel==="saved"?"":"saved")}>📌 Saved ({saved.length})</button>
{panel==="saved"&&<div className="saved">{saved.filter(x=>list.includes(x)).map(x=><button key={x} onClick={()=>jump(list.indexOf(x))}>Question {list.indexOf(x)+1}</button>)}<small>All saved items are on Home.</small></div>}
<button onClick={()=>toggle(!calc)}>🧮 Calculator</button>
<button onClick={()=>open(panel==="report"?"":"report")}>⚠️ Report Error</button>
{panel==="report"&&<><textarea placeholder="Describe the issue" value={reports[id]||""} onChange={e=>report({...reports,[id]:e.target.value})}/><small>Saved locally in Notes</small></>}
</section><button className="send" onClick={()=>go("Submit")}>Submit test</button></>:<>
{user}
{[["Home",homeOutline],["Notes",documentTextOutline],["Settings",settingsOutline],["Profiles",addCircle]].map(([t,ic])=><button key={t} onClick={()=>go(t)} className={page===t||t==="Profiles"?"highlight":""}>{icon(ic)}{t==="Profiles"?<span>Add User<small>{names.length} local profile{names.length===1?"":"s"}</small></span>:t}</button>)}
{run&&<button onClick={()=>go("Exam")}>Resume test</button>}</>}</aside>
<div className="workspace">
        <header>
          {tabs.includes(page) ? (
            <strong>
              <img src="./cap.svg" />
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
<main>
{!exam&&<div className="top">{page==="Home"?<span/>:<button onClick={back}>{icon(arrowBack)} Back</button>}<button onClick={()=>go("Profiles")}>{icon(personOutline)} Switch user</button></div>}
{page==="Settings"&&<><h1>Settings</h1><section><label className="check"><input type="checkbox" checked={large} onChange={()=>scale(!large)}/>Larger question text</label></section></>}
          {page === "Home" && (
            <>
              <h1>
                Good{" "}
                {hour < 12 ? "morning" : hour < 17 ? "afternoon" : "evening"},{" "}
                {name}
              </h1>
              <p>Hello there, we have a study plan drafted just for you.</p>
              <div className="intro">
                <button className="solid" onClick={() => go("Practice")}>
                  Get started
                </button>
                <span>Offline ✓</span>
              </div>
<div className="dashboard"><div>              <h2>Offline Features</h2>
              <div className="tiles">
                {[
                  ["📝", "Practice for UTME", "Practice"],
                  ["📖", "Study Material", "Study"],
                  ["🔖", "Saved Questions", "Read"],



                ].map(([em, label, target]) => (
                  <button
                    key={label}
                    onClick={() => {
                      if (target === "Read") {
                        search("");
                        move(0);
                        pick("Saved Questions");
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
                  <p>{run.end ? "Your timer is running." : "Saved attempt"}</p>
                  {primary("Resume test", () => go("Exam"))}
                </section>
              )}
<h2>Study tools</h2><div className="tiles"><button onClick={()=>go("Notes")}><span>✏️</span>Notes</button><button onClick={()=>go("Results")}><span>📊</span>Test Results</button><button onClick={()=>go("Settings")}><span>⚙️</span>Settings</button></div></div>
<div><section><span className="badge">UTME</span><h2>More from Edupro</h2><p>Choose a past paper and practise by year.</p>{primary("Practice by Year",()=>setup(true))}</section>
<section><h2>Latest test report</h2>
              {results[0] || (
                <p>Complete a practice test to see your report.</p>
              )}
              {primary("View result history", () => go("Results"))}</section></div></div>
            </>
          )}
          {page === "Profiles" && (
            <>
              <h1>Local profiles</h1>
              <p>
                Anyone using this device can open these profiles. Clearing app
                data removes all results.
              </p>
              {names.map((n) => (
                <div key={n}>
                  {row(
                    n,
                    n === name ? "Current profile" : "Switch profile",
                    () => {
                      choose(n);
                      go("Home");
                    },
                    icon(personOutline),
                  )}
                </div>
              ))}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  let n = e.target.elements.nickname.value.trim();
                  if (n) {
                    if (!names.includes(n)) save([...names, n]);
                    choose(n);
                    go("Home");
                  }
                }}
              >
                <input
                  required
                  maxLength="24"
                  placeholder="New nickname"
                  name="nickname"
                />
                <button className="solid">Create or switch</button>
              </form>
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
              <small>Saved on this device</small>{Object.entries(reports).filter(([k,v])=>v).map(([k,v])=><section key={k}>{rich(questions[k].Question)}<p>{v}</p></section>)}
            </>
          )}
          {page === "Practice" && (
            <>
              <h1>Practice Exam</h1>
<div className="practice"><div><section><div className="paper">📝</div><p>Take a practice test with your preferred subjects, exam year and timer settings.</p></section>              <h2>Set practice mode</h2>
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
                                ? minutes -
                                    (minutes % 60) +
                                    Number(e.target.value)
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
              </section></div><section>
                <h2>💡 Select practice type</h2>
                <label>
                  Select exam type
                  <select>
                    <option>Objectives</option>
                  </select>
                </label>
<p>Choose your subjects and practise with a mix of questions.</p>                {primary("Practice by Subject", () => setup(false))}
<p>Select a subject and a past examination year.</p>                {primary("Practice by Year", () => setup(true))}
              </section>
</div>






































            </>
          )}
          {page === "Setup" && (
            <>
              <h1>Practice by {yearMode ? "Year" : "Subject"}</h1>
              <p>
                {yearMode
                  ? "Choose a subject and year."
                  : "Choose one subject or up to four for a mock exam."}
              </p>
              <input
                type="search"
                placeholder="Search subjects"
                value={query}
                onChange={(e) => find(e.target.value)}
              />
              {subjects
                .filter(
                  (t) =>
                    t.toLowerCase().includes(query.trim().toLowerCase()) &&
                    (!yearMode || years(t).length),
                )
                .map((t) => (
                  <label className="check subject" key={t}>
                    <input
                      type={yearMode ? "radio" : "checkbox"}
                      checked={selected.includes(t)}
                      disabled={
                        !yearMode &&
                        selected.length === 4 &&
                        !selected.includes(t)
                      }
                      onChange={() => {
                        if (yearMode) {
                          select([t]);
                          setYear(years(t)[0]);
                        } else
                          select(
                            selected.includes(t)
                              ? selected.filter((a) => a !== t)
                              : [...selected, t],
                          );
                      }}
                    />
                    {t}
                  </label>
                ))}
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
              {subjects.map((t, i) => (
                <div key={t}>
                  {row(
                    t,
                    "",
                    () => {
                      search("");
                      pick(t);
                      move(0);
                      go("Read");
                    },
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
              {!q && <p>{topic==="Saved Questions" && !saved.length?"Tap Save Question during a test to collect questions here.":"No matching questions."}</p>}
            </>
          )}
          {(exam || review || reading) && q && (
            <>
              {!reading && session.subjects && (
                <div className="switch">
                  {session.subjects.map((t, n) => (
                    <button
                      key={t}
                      className={Math.floor(pos / 50) === n ? "selected" : ""}
                      onClick={() => jump(n * 50)}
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
                      ((pos % 50) + 1) +
                      " of " +
                      Math.min(50, list.length)}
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

              <h3>{rich(q.Question)}</h3>
              {q.Options.map((o) => {
                const chosen = !reading && session.a[id] === o.Key;
                return (
                  <button
                    key={o.Key}
                    disabled={!exam}
                    className={
                      "option " +
                      (!exam && o.Key === q.Answer
                        ? "right"
                        : chosen
                          ? exam
                            ? "selected"
                            : "wrong"
                          : "")
                    }
                    onClick={() =>
                      setRun({ ...run, a: { ...run.a, [id]: o.Key } })
                    }
                  >
                    {exam ? (
                      <input type="radio" checked={!!chosen} readOnly />
                    ) : (
                      <b>{o.Key}</b>
                    )}
                    {rich(o.Value)}
                  </button>
                );
              })}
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
                    Next →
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
                    {answered} of {list.length} answered
                  </h2>
                  <div className="grid">
                    {list.map((i, n) =>
                      session.subjects &&
                      Math.floor(n / 50) !== Math.floor(pos / 50) ? null : (
                        <button
                          key={i}
                          className={
                            (run.a[i] ? "selected " : "") +
                            (run.flags[i] ? "flag " : "") +
                            (n === pos ? "current" : "")
                          }
                          onClick={() => jump(n)}
                        >
                          {session.subjects ? (n % 50) + 1 : n + 1}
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
                    ? result.score * 2 + "/" + result.subjects.length * 100
                    : percent(result) + "%"}
                </h1>
                {result.score} correct out of {result.list.length}
              </article>
              {result.subjects?.map((t, n) => (
                <section key={t} className="split">
                  <span>
                    {t}
                    <small>{marks(result, n) / 2} of 50 correct</small>
                  </span>
                  <b>{marks(result, n)}/100</b>
                </section>
              ))}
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
            {selected.length > 0 && <small>{selected.join(" · ")}</small>}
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
              <IonButton
                expand="block"
                disabled={!selected.length}
                onClick={start}
              >
                Start Test
              </IonButton>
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
</div></div>
    </IonApp>
  );
}

createRoot(document.getElementById("root")).render(<Root />);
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


import "./desktop.css"