// scripts.js
// Fetch and display public GitHub repositories for Ans Arab

document.addEventListener('DOMContentLoaded', () => {
  const githubContainer = document.getElementById('github-projects');
  if (!githubContainer) return;

  // Replace this username if the GitHub profile changes
  const username = 'anasarb1';
  const apiUrl = `https://api.github.com/users/${username}/repos?sort=updated&per_page=6`;

  fetch(apiUrl)
    .then((response) => {
      if (!response.ok) {
        throw new Error('Unable to fetch GitHub repositories.');
      }
      return response.json();
    })
    .then((repos) => {
      repos.forEach((repo) => {
        // Skip forks and archived repos
        if (repo.fork || repo.archived) return;
        const card = document.createElement('div');
        card.className = 'repo-card';
        const name = document.createElement('a');
        name.href = repo.html_url;
        name.target = '_blank';
        name.textContent = repo.name;
        const description = document.createElement('p');
        description.textContent = repo.description || 'No description available.';
        card.appendChild(name);
        card.appendChild(description);
        githubContainer.appendChild(card);
      });
    })
    .catch((error) => {
      // Provide fallback message in case of error
      const errorMsg = document.createElement('p');
      errorMsg.textContent = 'Unable to load GitHub projects at this time.';
      githubContainer.appendChild(errorMsg);
      console.error(error);
    });
});