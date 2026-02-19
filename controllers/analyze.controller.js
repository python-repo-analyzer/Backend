const { getRepoTree } = require("../services/github.service");
const { analyzePythonFile } = require("../services/treeBuilder.service");
const buildTree = require("../services/buildTree.service");

exports.analyzeRepo = async (req, res) => {

  console.log(req.body);
  try {
    const { repoUrl } = req.body;

    // 1️⃣ get full repo structure
    const items = await getRepoTree(repoUrl);

    // 2️⃣ parse python files
    const analysisMap = {};

    for (const item of items.filter(i => i.raw)) {
      const data = await analyzePythonFile(item);
      analysisMap[item.path] = data;
    }

    // 3️⃣ build hierarchical tree
    const tree = buildTree(items, analysisMap);

    res.json(tree);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
