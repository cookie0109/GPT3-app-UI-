import { useEffect, useState } from 'react';
import { articles, findArticles, getPageCount, PAGE_SIZE } from './catalog.js';
import {
  exportSavedArticles,
  loadSavedArticles,
  storeSavedArticles,
  toggleSavedArticle,
} from './savedArticles.js';
import './reading-list.css';

const topics = ['All topics', ...new Set(articles.map((article) => article.topic))];

export default function ReadingList() {
  const [query, setQuery] = useState('');
  const [topic, setTopic] = useState(topics[0]);
  const [longestFirst, setLongestFirst] = useState(false);
  const [page, setPage] = useState(1);
  const [savedIds, setSavedIds] = useState(() => loadSavedArticles(window.localStorage));

  useEffect(() => {
    storeSavedArticles(window.localStorage, savedIds);
  }, [savedIds]);

  const results = findArticles(query, topic, longestFirst);
  const pageCount = getPageCount(results.length);
  const offset = (page - 1) * PAGE_SIZE;
  const visibleArticles = results.slice(offset, offset + PAGE_SIZE);
  const savedArticles = savedIds
    .map((id) => articles.find((article) => article.id === id))
    .filter(Boolean);
  const savedMinutes = articles.reduce((sum, article) => sum + article.minutes, 0);

  function toggle(id) {
    setSavedIds((current) => toggleSavedArticle(current, id));
  }

  return (
    <main className="reading-list">
      <h1>GPT-3 reading list</h1>
      <div className="reading-list__filters">
        <label>
          Search articles
          <input type="search" value={query} onChange={(event) => {
            setQuery(event.target.value);
            setPage(1);
          }} />
        </label>
        <label>
          Topic
          <select value={topic} onChange={(event) => {
            setTopic(event.target.value);
            setPage(1);
          }}>
            {topics.map((option) => <option key={option}>{option}</option>)}
          </select>
        </label>
        <label>
          Reading time
          <select value={longestFirst ? 'longest' : 'shortest'} onChange={(event) => {
            setLongestFirst(event.target.value === 'longest');
            setPage(1);
          }}>
            <option value="shortest">Shortest first</option>
            <option value="longest">Longest first</option>
          </select>
        </label>
      </div>

      <section aria-labelledby="browse-articles">
        <h2 id="browse-articles">Browse articles</h2>
        {results.length === 0 && <p>No matching articles.</p>}
        <ul className="reading-list__articles">
          {visibleArticles.map((article) => (
            <li key={article.id}>
              <div>
                <h3>{article.title}</h3>
                <p>{article.topic} · {article.minutes} min</p>
              </div>
              <span className="reading-list__save" onClick={() => toggle(article.id)}>
                {savedIds.includes(article.id) ? 'Unsave' : 'Save'}
              </span>
            </li>
          ))}
        </ul>
        <nav className="reading-list__pagination" aria-label="Article pages">
          <button type="button" disabled={page <= 1} onClick={() => setPage(page - 1)}>
            Previous
          </button>
          <span>Page {page} of {pageCount}</span>
          <button type="button" disabled={page >= pageCount} onClick={() => setPage(page + 1)}>
            Next
          </button>
        </nav>
      </section>

      <section aria-labelledby="saved-articles">
        <h2 id="saved-articles">Saved articles</h2>
        <p>{savedArticles.length} saved · {savedMinutes} min total</p>
        <ul className="reading-list__articles">
          {savedArticles.map((article) => (
            <li key={article.id}>
              {article.title}
              <button type="button" onClick={() => toggle(article.id)}>Remove</button>
            </li>
          ))}
        </ul>
        <button
          type="button"
          disabled={savedArticles.length === 0}
          onClick={() => exportSavedArticles(articles)}
        >
          Export saved articles
        </button>
      </section>
    </main>
  );
}
