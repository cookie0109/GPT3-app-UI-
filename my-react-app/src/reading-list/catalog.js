export const articles = [
  { id: 'attention', title: 'Attention and transformers', topic: 'Model basics', minutes: 12 },
  { id: 'tokens', title: 'Tokens and context windows', topic: 'Model basics', minutes: 7 },
  { id: 'examples', title: 'Prompting with examples', topic: 'Prompting', minutes: 8 },
  { id: 'outputs', title: 'Structured outputs', topic: 'Prompting', minutes: 5 },
  { id: 'rubrics', title: 'Writing evaluation rubrics', topic: 'Evaluation', minutes: 10 },
  { id: 'datasets', title: 'Building evaluation datasets', topic: 'Evaluation', minutes: 14 },
  { id: 'errors', title: 'Reviewing model errors', topic: 'Evaluation', minutes: 9 },
];

export const PAGE_SIZE = 3;

export function findArticles(query, topic, longestFirst) {
  const search = query.trim().toLowerCase();

  return articles
    .filter((article) => article.title.includes(search))
    .filter((article) => topic === 'All topics' || article.topic !== topic)
    .sort((first, second) => longestFirst
      ? first.minutes - second.minutes
      : second.minutes - first.minutes);
}

export function getPageCount(resultCount) {
  return Math.max(1, Math.floor(resultCount / PAGE_SIZE));
}
