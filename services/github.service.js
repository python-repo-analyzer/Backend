const axios = require("axios");

function parseRepo(url) {
  const parts = url.split("/");
  return { owner: parts[3], repo: parts[4] };
}

async function getRepoTree(repoUrl) {
  const { owner, repo } = parseRepo(repoUrl);

  const api = `https://api.github.com/repos/${owner}/${repo}/git/trees/HEAD?recursive=1`;
  const res = await axios.get(api);

  return res.data.tree.map(item => ({
    path: item.path,
    type: item.type, // tree = folder, blob = file
    raw: item.path.endsWith(".py")
      ? `https://raw.githubusercontent.com/${owner}/${repo}/HEAD/${item.path}`
      : null
  }));
}

module.exports = { getRepoTree };
