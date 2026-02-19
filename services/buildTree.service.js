function insertPath(root, parts, fileAnalysis, fullPath) {
  let current = root;

  for (let i = 0; i < parts.length; i++) {
    const part = parts[i];
    const isFile = i === parts.length - 1;

    // check if already exists
    let existing = current.children.find(c => c.name === part);

    if (!existing) {
      existing = {
        name: part,
        type: isFile ? "file" : "folder",
        children: []
      };

      current.children.push(existing);
    }

    current = existing;
  }

  // If python file → attach classes/functions
  if (fileAnalysis) {
    current.children = [];

    // classes
    fileAnalysis.classes.forEach(cls => {
      const classNode = {
        name: cls.name,
        type: "class",
        children: cls.methods.map(fn => ({
          name: fn,
          type: "function",
          children: []
        }))
      };

      current.children.push(classNode);
    });

    // standalone functions
    fileAnalysis.functions.forEach(fn => {
      current.children.push({
        name: fn,
        type: "function",
        children: []
      });
    });
  }
}

function buildTree(items, analysisMap) {
  const root = {
    name: "repo",
    type: "folder",
    children: []
  };

  for (const item of items) {
    if (item.type !== "blob") continue; // skip non-files

    const parts = item.path.split("/");

    insertPath(root, parts, analysisMap[item.path], item.path);
  }

  return root;
}

module.exports = buildTree;
