const list = document.querySelector('#repositories');
const status = document.querySelector('#status');
const search = document.querySelector('#search');

let repositories = [];

function renderRepositories(keyword = '') {
  list.replaceChildren();

  const query = keyword.trim().toLowerCase();

  const filtered = repositories.filter(repo => {
    const name = (repo.name || '').toLowerCase();
    const description = (repo.description || '').toLowerCase();

    return name.includes(query) || description.includes(query);
  });

  for (const repo of filtered) {
    const url = new URL(repo.url);

    if (url.protocol !== 'https:' || url.hostname !== 'github.com') {
      continue;
    }

    const item = document.createElement('li');

    const link = document.createElement('a');
    link.textContent = repo.name;
    link.href = url.href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';

    const description = document.createElement('p');
    description.textContent = repo.description || 'No description';

    const meta = document.createElement('div');
    meta.className = 'meta';
    meta.textContent =
      `${repo.language || 'Unknown language'} · ★ ${Number(repo.stars || 0).toLocaleString()}`;

    item.append(link, description, meta);
    list.append(item);
  }

  status.textContent = filtered.length === 0
    ? 'No matching repositories found.'
    : '';
}

async function loadRepositories() {
  try {
    const response = await fetch('./events.json');

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    repositories = await response.json();

    if (!Array.isArray(repositories)) {
      throw new Error('Invalid repository data');
    }

    renderRepositories();

  } catch (error) {
    status.textContent = 'Could not load repositories.';
    console.error(error);
  }
}

search.addEventListener('input', event => {
  renderRepositories(event.target.value);
});

loadRepositories();
