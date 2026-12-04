export const RING = 2 * Math.PI * 52;

export function itemKey(modId, bucket, index) {
  return `${modId}:${bucket}:${index}`;
}

export function moduleText(mod) {
  const parts = [mod.title, mod.note, mod.intro || "", mod.priorityLabel];
  (mod.sections || []).forEach((section) => {
    parts.push(section.title, section.code, ...section.items);
  });
  parts.push(...(mod.projects || []));
  (mod.capstones || []).forEach((project) => {
    parts.push(project.title, ...project.items);
  });
  return parts.join(" ").toLowerCase();
}

export function sectionText(section) {
  return [section.title, section.code, ...section.items].join(" ").toLowerCase();
}

export function moduleCounts(mod, done) {
  let total = 0;
  let complete = 0;
  const mark = (key) => {
    total += 1;
    if (done.has(key)) complete += 1;
  };
  (mod.sections || []).forEach((section, index) => {
    section.items.forEach((_, itemIndex) => mark(itemKey(mod.id, `s${index}`, itemIndex)));
  });
  (mod.projects || []).forEach((_, itemIndex) => mark(itemKey(mod.id, "p", itemIndex)));
  (mod.capstones || []).forEach((project, index) => {
    project.items.forEach((_, itemIndex) => mark(itemKey(mod.id, `c${index}`, itemIndex)));
  });
  return { total, done: complete };
}

export function totalTopics(modules, done) {
  return modules.reduce((sum, mod) => sum + moduleCounts(mod, done).total, 0);
}

export function checkedTopics(modules, done) {
  return modules.reduce((sum, mod) => sum + moduleCounts(mod, done).done, 0);
}

export function countHits(mod, query) {
  if (!query) return 0;
  let hits = 0;
  const consider = (text) => {
    if (text && String(text).toLowerCase().includes(query)) hits += 1;
  };
  consider(mod.title);
  consider(mod.intro);
  (mod.sections || []).forEach((section) => {
    consider(section.title);
    section.items.forEach(consider);
  });
  (mod.projects || []).forEach(consider);
  (mod.capstones || []).forEach((project) => {
    consider(project.title);
    project.items.forEach(consider);
  });
  return hits;
}

export function firstOpenKey(mod, done) {
  for (let sectionIndex = 0; sectionIndex < (mod.sections || []).length; sectionIndex += 1) {
    const section = mod.sections[sectionIndex];
    for (let itemIndex = 0; itemIndex < section.items.length; itemIndex += 1) {
      const key = itemKey(mod.id, `s${sectionIndex}`, itemIndex);
      if (!done.has(key)) return { key, sectionId: `${mod.id}:${sectionIndex}` };
    }
  }
  for (let itemIndex = 0; itemIndex < (mod.projects || []).length; itemIndex += 1) {
    const key = itemKey(mod.id, "p", itemIndex);
    if (!done.has(key)) return { key };
  }
  for (let projectIndex = 0; projectIndex < (mod.capstones || []).length; projectIndex += 1) {
    const project = mod.capstones[projectIndex];
    for (let itemIndex = 0; itemIndex < project.items.length; itemIndex += 1) {
      const key = itemKey(mod.id, `c${projectIndex}`, itemIndex);
      if (!done.has(key)) return { key };
    }
  }
  return null;
}

export function loadDone(storageKey) {
  try {
    const raw = JSON.parse(localStorage.getItem(storageKey) || "[]");
    return new Set(Array.isArray(raw) ? raw : []);
  } catch {
    return new Set();
  }
}

export function saveDone(storageKey, done) {
  localStorage.setItem(storageKey, JSON.stringify([...done]));
}

export function progressLabel(doneCount, total) {
  if (!total || doneCount === 0) return "0%";
  const pct = Math.round((doneCount / total) * 100);
  if (doneCount > 0 && pct === 0) return "<1%";
  return `${pct}%`;
}
