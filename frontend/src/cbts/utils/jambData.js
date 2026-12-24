import catalog from "../bank/manifest.json";
import banks from "./banks";

export const subjects = catalog.subjects.map(item => item.name);
export const questions = Object.create(null);
export const metadata = Object.create(null);
export let activated = false;
const pools = new Map();
export const years = name => metadata[name].years;

export async function loadManifest() {
  const product = localStorage.getItem("cbts:product.web");
  activated = Boolean(product && localStorage.getItem("cbts:licensed.web") === product);
  pools.clear();
  for (const item of catalog.subjects) {
    metadata[item.name] = {
      years: activated ? item.years : item.years.slice(0, 1),
      topics: activated ? item.topics : []
    };
  }
}

export function ids(name) { return pools.get(name) || []; }
export async function loadAllQuestions(name) {
  if (pools.has(name)) return pools.get(name);
  const rows = await banks[name]();
  if (pools.has(name)) return pools.get(name);
  if (!Array.isArray(rows)) throw Error("Unknown subject");
  const latest = years(name)[0];
  let indexes = rows.map((_, i) => i);
  if (!activated) {
    const sample = indexes.filter(i => rows[i].source === latest);
    indexes = (sample.length >= 5 ? sample : indexes).slice(0, 5);
  }
  const keys = indexes.map(i => {
    const key = name + "|" + i;
    questions[key] = rows[i];
    return key;
  });
  pools.set(name, keys);
  return keys;
}
export const preload = name => loadAllQuestions(name).catch(() => {});
export async function restore(keys) {
  await Promise.all([...new Set(keys.map(key => key.split("|")[0]))].map(loadAllQuestions));
  for (const key of keys) {
    const name = key.split("|")[0];
    if (!ids(name).includes(key)) throw Error("Question unavailable");
  }
}
export async function loadSubjectQuestions(name, topics = [], limit = 50, year = "") {
  const list = (await loadAllQuestions(name)).filter(key => !year || questions[key].source === year);
  if (!list.length) throw Error("No questions for this year");
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  const priority = new Set(topics);
  if (priority.size) list.sort((a,b) => Number(priority.has(questions[b].Topic)) - Number(priority.has(questions[a].Topic)));
  return list.slice(0, Math.min(limit, activated ? 50 : 5));
}
