import React, { useState } from "react";
import { subjects, metadata, years } from "../utils/jambData";
export default function Topic({
  selected,
  select,
  query,
  find,
  yearMode,
  setYear,
  focus,
  setFocus,
}) {
  const [editing, edit] = useState("");
  const shown = subjects.filter(
    (t) =>
      t.toLowerCase().includes(query.trim().toLowerCase()) &&
      (!yearMode || years(t).length),
  );
  function toggleSubject(t) {
    if (yearMode) {
      select([t]);
      setYear(years(t)[0]);
      return;
    }
    if (selected.includes(t)) {
      select(selected.filter((s) => s !== t));
      edit("");
      setFocus({ ...focus, [t]: [] });
    } else if (selected.length < 4) select([...selected, t]);
  }
  return (
    <>
      <h1>Practice by {yearMode ? "Year" : "Subject"}</h1>
      <p>
        {yearMode
          ? "Select a subject, then choose its exam year below."
          : "Select one subject to practise or up to four for a mock exam."}
      </p>
      <div className="finder">
        <input
          type="search"
          aria-label="Find a subject"
          value={query}
          onChange={(e) => find(e.target.value)}
          placeholder="Search subjects"
        />
        {query && <button onClick={() => find("")}>Show all</button>}
      </div>
      <div className="catalog">
        {shown.map((t) => {
          const on = selected.includes(t);
          const topics = focus[t] || [];
          return (
            <div key={t} className={on ? "item picked" : "item"}>
              <label className="subject-item">
                <input
                  type={yearMode ? "radio" : "checkbox"}
                  name="subject"
                  checked={on}
                  disabled={!yearMode && !on && selected.length >= 4}
                  onChange={() => toggleSubject(t)}
                />
                {t}
              </label>
              {on && !yearMode && metadata[t].topics.length > 0 && (
                <button
                  className="focus"
                  onClick={() => edit(editing === t ? "" : t)}
                >
                  {editing === t ? "Done" : "Select topics"}
                </button>
              )}
              {editing === t && (
                <div className="topics">
                  <small>
                    Selected topics come first. Other topics fill any remaining
                    places.
                  </small>
                  {metadata[t].topics.map((topic) => (
                    <label key={topic}>
                      <input
                        type="checkbox"
                        checked={topics.includes(topic)}
                        onChange={() =>
                          setFocus({
                            ...focus,
                            [t]: topics.includes(topic)
                              ? topics.filter((v) => v !== topic)
                              : [...topics, topic],
                          })
                        }
                      />
                      {topic}
                    </label>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
      {!shown.length && <p>No match. Try another subject or show all.</p>}
    </>
  );
}
