exports.analyzeRepo = async (req, res) => {
  try {
    const { repoUrl } = req.body;

    // temporary response
    res.json({
      message: "Repo received",
      repoUrl
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

