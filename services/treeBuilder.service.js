const fs = require("fs-extra");
const path = require("path");
const axios = require("axios");
const { execFile } = require("child_process");

const TEMP = path.join(__dirname, "../../temp");

async function analyzePythonFile(file) {
  await fs.ensureDir(TEMP);
  const localPath = path.join(TEMP, file.path.replace(/\//g, "_"));

  const res = await axios.get(file.raw);
  await fs.writeFile(localPath, res.data);

  const parserPath = path.join(__dirname, "../parser/parser.py");

  return new Promise((resolve, reject) => {
    execFile("python", [parserPath, localPath], (err, stdout) => {
      if (err) return reject(err);
      resolve(JSON.parse(stdout));
    });
  });
}

module.exports = { analyzePythonFile };
