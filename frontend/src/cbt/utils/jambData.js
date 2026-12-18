// src/utils/jambData.js
const base = () => process.env.PUBLIC_URL;

const loadManifest = async () => {
  const res = await fetch(`${base()}/jamb/manifest.json`);
  if (!res.ok) throw new Error(`Could not load manifest (${res.status})`);
  const data = await res.json();
  return data.subjects;
};

// Reads every JSON file for a subject and returns one flat array of questions
export const loadAllQuestions = async (subject) => {
  const subjects = await loadManifest();
  const entry = subjects.find((s) => s.name === subject);
  if (!entry) return [];

  const all = [];
  for (const file of entry.files) {
    const res = await fetch(
      `${base()}/jamb/${encodeURIComponent(subject)}/${encodeURIComponent(file)}`
    );
    if (!res.ok) continue;
    const raw = await res.json();

    Object.entries(raw).forEach(([key, q]) => {
      all.push({ id: `${file}-${key}`, file, ...q });
    });
  }
  return all;
};

// Used by the "Select Topics" modal
export const loadSubjectTopics = async (subject) => {
  const questions = await loadAllQuestions(subject);
  const topics = new Set(questions.map((q) => q.Topic).filter(Boolean));
  return [...topics].sort();
};

// Used by the Start Test page
export const loadSubjectQuestions = async (
  subject,
  selectedTopics = [],
  limit = 50
) => {
  const all = await loadAllQuestions(subject);

  const filtered = selectedTopics.length
    ? all.filter((q) => selectedTopics.includes(q.Topic))
    : all;

  // Shuffle so each test is different, then take the limit
  const shuffled = [...filtered].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, limit);
};