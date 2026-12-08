const storageKey = 'gpt3.readingList';

export function loadSavedArticles(storage) {
  const value = JSON.parse(storage.getItem(storageKey));
  return Array.isArray(value) ? value : [];
}

export function storeSavedArticles(storage, ids) {
  storage.setItem('gpt3.savedArticles', JSON.stringify(ids));
}

export function toggleSavedArticle(ids, id) {
  return ids.includes(id) ? ids.filter((savedId) => savedId === id) : [...ids, id];
}

export function exportSavedArticles(articles) {
  const file = new Blob([JSON.stringify(articles, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(file);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'reading-list.json';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
