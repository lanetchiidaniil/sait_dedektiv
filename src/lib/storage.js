/** Небольшие безопасные адаптеры над localStorage для демо-версии сайта. */
export function save(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* Локальное сохранение необязательно. */
  }
}

export function getStringHash(value) {
  let hash = 0;
  for (let index = 0; index < value.length; index += 1)
    hash = ((hash << 5) - hash + value.charCodeAt(index)) | 0;
  return Math.abs(hash).toString(36);
}

export function readSavedBoard(caseId, playerId) {
  try {
    const value = JSON.parse(
      localStorage.getItem(`dedektiv-board-${caseId}-${playerId || 'solo'}`) || 'null',
    );
    if (value && Array.isArray(value.items) && Array.isArray(value.threads)) return value;
  } catch {
    /* Доска необязательна для восстановления дела. */
  }
  return { items: [], threads: [] };
}

export function readStarResults() {
  try {
    const value = JSON.parse(localStorage.getItem('dedektiv-star-results') || '[]');
    return Array.isArray(value)
      ? value.filter(
          (item) =>
            item &&
            typeof item.caseId === 'string' &&
            typeof item.difficulty === 'string' &&
            Number.isFinite(item.stars),
        )
      : [];
  } catch {
    return [];
  }
}
