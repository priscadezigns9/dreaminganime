(() => {
  'use strict';
  const FEED = '/assets/anime-news.json';
  const ANN_HOSTS = new Set(['animenewsnetwork.com', 'www.animenewsnetwork.com']);

  function formatDate(value, options) {
    if (!value) return '';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '';
    return new Intl.DateTimeFormat('en', { timeZone: 'America/Port_of_Spain', ...options }).format(date);
  }

  function makeCard(item) {
    let url;
    try {
      url = new URL(item.url);
      if (url.protocol !== 'https:' || !ANN_HOSTS.has(url.hostname)) return null;
    } catch (_) { return null; }

    const card = document.createElement('article');
    card.className = 'anime-news-card';
    const meta = document.createElement('p');
    meta.className = 'anime-news-meta';
    meta.textContent = formatDate(item.published_at, { month: 'short', day: 'numeric', year: 'numeric' }) || 'Anime news';
    card.append(meta);

    const heading = document.createElement('h3');
    const link = document.createElement('a');
    link.href = url.href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = item.title || 'Read the story';
    heading.append(link);
    card.append(heading);

    if (item.summary) {
      const summary = document.createElement('p');
      summary.className = 'anime-news-summary';
      summary.textContent = item.summary;
      card.append(summary);
    }
    const source = document.createElement('a');
    source.className = 'anime-news-source';
    source.href = url.href;
    source.target = '_blank';
    source.rel = 'noopener noreferrer';
    source.textContent = 'Read at Anime News Network';
    card.append(source);
    return card;
  }

  async function load() {
    const containers = [...document.querySelectorAll('[data-anime-news]')];
    if (!containers.length) return;
    const statuses = [...document.querySelectorAll('[data-anime-news-status]')];
    const updateEls = [...document.querySelectorAll('[data-anime-news-updated]')];
    containers.forEach((el) => el.setAttribute('aria-busy', 'true'));
    try {
      const response = await fetch(FEED, { cache: 'no-store', headers: { Accept: 'application/json' } });
      if (!response.ok) throw new Error('Feed request failed');
      const data = await response.json();
      if (!Array.isArray(data.items) || !data.items.length) throw new Error('No recent headlines');
      for (const container of containers) {
        const limit = Math.max(1, Number(container.dataset.limit) || 12);
        const cards = data.items.slice(0, limit).map(makeCard).filter(Boolean);
        container.replaceChildren(...cards);
        container.setAttribute('aria-busy', 'false');
      }
      statuses.forEach((el) => { el.textContent = ''; el.hidden = true; });
      const label = formatDate(data.updated_at, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
      updateEls.forEach((el) => { el.textContent = label ? `Feed refreshed ${label} AST` : ''; });
    } catch (_) {
      containers.forEach((el) => el.setAttribute('aria-busy', 'false'));
      statuses.forEach((el) => { el.textContent = 'The news feed is temporarily unavailable. Please try again soon.'; el.hidden = false; });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', load, { once: true });
  else load();
})();
