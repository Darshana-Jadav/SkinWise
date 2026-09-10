/*
  Keeps the latest quiz result for the current tab so that a refresh
  (or a browser back) on /recommendations does not fall through to the
  empty state. sessionStorage, so it clears when the tab closes.
*/

const KEY = "skinwise:quiz-result";

export function saveQuizResult(result) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(result));
  } catch {
    /* Private mode or a full quota: the in-memory result still works. */
  }
}

export function loadQuizResult() {
  try {
    const raw = sessionStorage.getItem(KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw);

    return Array.isArray(parsed?.recommendations) ? parsed : null;
  } catch {
    return null;
  }
}

export function clearQuizResult() {
  try {
    sessionStorage.removeItem(KEY);
  } catch {
    /* nothing to do */
  }
}
