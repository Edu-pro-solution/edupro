import { useState, useEffect } from "react";
import {
  FaBell,
  FaCog,
  FaHome,
  FaNewspaper,
  FaStickyNote
} from "react-icons/fa";
import AddUser from "./AddUser";
import "./admin.css";
import TopicModal from "./TopicModal";
import { useNavigate } from "react-router-dom";
import { loadSubjectTopics } from "../utils/jambData";
const Topic = () => {
  const [activeTab, setActiveTab] = useState("key");
  const [showModal, setShowModal] = useState(false);
const navigate = useNavigate();
  const [selectedSubject, setSelectedSubject] = useState("");
  const [subjectTopics, setSubjectTopics] = useState({});
  
const [subjects, setSubjects] = useState([]);
  const [subjectsState, setSubjectsState] = useState({});
const API_BASE = process.env.REACT_APP_API_URL;
useEffect(() => {
  const loadSubjects = async () => {
    try {
      const res = await fetch(`${process.env.PUBLIC_URL}/jamb/manifest.json`);
      if (!res.ok) throw new Error(`Manifest request failed: ${res.status}`);
      const data = await res.json();
      setSubjects(data.subjects); // the manifest wraps the list in "subjects"
    } catch (err) {
      console.error("Error loading subjects:", err);
    }
  };

  loadSubjects();
}, []);

  const handleSubjectClick = (subject) => {
    setSelectedSubject(subject);
    setShowModal(true);
  };


  const toggleSubject = (subject) => {
  setSubjectsState((prev) => ({
    ...prev,
    [subject]: prev[subject]
      ? { ...prev[subject], enabled: !prev[subject].enabled }
      : {
          enabled: true,
          topicCount: 10,   
          includeTheory: false,
          selectedTopics: []
        }
  }));
};
const openTopicModal = async (name) => {
  setSelectedSubject(name);

  if (!subjectTopics[name]) {
    try {
      const topics = await loadSubjectTopics(name);
      setSubjectTopics((prev) => ({ ...prev, [name]: topics }));
    } catch (err) {
      console.error("Error loading topics:", err);
      setSubjectTopics((prev) => ({ ...prev, [name]: [] }));
    }
  }

  setShowModal(true);
};

  const handleSubmitTopics = (subject, topics) => {
    setSubjectsState((prev) => ({
      ...prev,
      [subject]: {
        ...prev[subject],
        selectedTopics: topics
      }
    }));
  };

  return (
    <div className="dashboard">
      {/* SIDEBAR */}
      <aside className="sidebar">
        <div className="profile">
          <div className="avatar" />
          <div className="bell">
            <FaBell />
            <span className="badge">23</span>
          </div>
        </div>

        <nav>
          <button className="active"><FaHome /> Home</button>
          <button><FaStickyNote /> Notes</button>
          <button><FaNewspaper /> News</button>
          <button><FaCog /> Settings</button>
        </nav>

        <AddUser open={showModal} onClose={() => setShowModal(false)} />
      </aside>

{/* MAIN */}
<main className="bodys">
  <header className="headers">
    <h1>Practice by Topic</h1>
  </header>

  <section className="topic-container">

    {/* ADD SUBJECT BUTTON */}
    <button className="add-subject-btn">
      + Add Practice Subjects
    </button>
<div className="subject-list">
 {subjects.map((subject) => {
  const name = subject.name;
  const state = subjectsState[name] || {
    enabled: false,
    topicCount: 10,
    includeTheory: false,
    selectedTopics: [],
  };

  return (
    <div key={name} className="subject-block">
      {/* SUBJECT CHECKBOX */}
      <label className="subject-item">
        <input
          type="checkbox"
          checked={state.enabled}
          onChange={() => toggleSubject(name)}
        />
        <span>{name}</span>
      </label>

      {state.enabled && (
        <div className="subject-options">
          {/* SELECT TOPICS */}
          <button
            className="select-topics-btn"
            onClick={() => openTopicModal(name)}
          >
            Select Topics
          </button>

          {/* NUMBER OF QUESTIONS */}
          <select
            className="question-count-select"
            value={state.topicCount}
            onChange={(e) =>
              setSubjectsState((prev) => ({
                ...prev,
                [name]: {
                  ...state,
                  topicCount: Number(e.target.value),
                },
              }))
            }
          >
            {[5, 10, 15, 20, 30].map((num) => (
              <option key={num} value={num}>
                {num}
              </option>
            ))}
          </select>

          {/* INCLUDE THEORY */}
          <label className="theory-toggle">
            <input
              type="checkbox"
              checked={state.includeTheory}
              onChange={(e) =>
                setSubjectsState((prev) => ({
                  ...prev,
                  [name]: {
                    ...state,
                    includeTheory: e.target.checked,
                  },
                }))
              }
            />
            <span>Include Theory</span>
          </label>

          {/* SELECTED TOPICS */}
          {state.selectedTopics.length > 0 && (
            <div className="selected-topics">
              {state.selectedTopics.join(", ")}
            </div>
          )}
        </div>
      )}
    </div>
  );
})}
</div>


<button
  className="start-test-btn"
  onClick={() => {
    const enabledSubjects = Object.fromEntries(
      Object.entries(subjectsState).filter(
        ([_, value]) => value.enabled
      )
    );

    localStorage.setItem(
      "examConfig",
      JSON.stringify({ subjects: enabledSubjects })
    );

    navigate("/cbt/start-test");
  }}
>
  Start Test
</button>


  </section>
</main>
 <TopicModal
        open={showModal}
        onClose={() => setShowModal(false)}
        subject={selectedSubject}
topics={subjectTopics[selectedSubject] || []}

        onSubmit={handleSubmitTopics}
      />

    </div>
  );
};

export default Topic;
