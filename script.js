const list = document.querySelector('#repositories');
const status = document.querySelector('#status');

async function loadRepositories() {
  try {
    const response = await fetch('./events.json');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const repositories = await response.json();
    if (!Array.isArray(repositories)) throw new Error('Invalid repository data');
    list.replaceChildren();
    for (const repo of repositories) {
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.textContent = repo.name;
      const url = new URL(repo.url);
      if (url.protocol !== 'https:' || url.hostname !== 'github.com') continue;
      link.href = url.href;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      const description = document.createElement('p');
      description.textContent = repo.description || 'No description';
      const meta = document.createElement('div');
      meta.className = 'meta';
      meta.textContent = `${repo.language || 'Unknown language'} · ★ ${Number(repo.stars || 0).toLocaleString()}`;
      item.append(link, description, meta);
      list.append(item);
    }
    if (!list.children.length) status.textContent = 'No repositories to display.';
  } catch (error) {
    status.textContent = 'Could not load repositories. Serve this folder with a local web server.';
    console.error(error);
  }
}
loadRepositories();
