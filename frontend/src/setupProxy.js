// Create React App development only. If setupProxy already exists, merge the middleware.
const path = require("node:path");
const { pathToFileURL } = require("node:url");
module.exports = function attachCbts(app) {
  if (!require("node:fs").existsSync(path.resolve(__dirname, "../cbts-server/server.mjs"))) return;
  const api = import(
    pathToFileURL(path.resolve(__dirname, "../cbts-server/server.mjs")).href
  );
  app.use((req, res, next) => {
    if (!req.url.startsWith("/cbts/api/")) return next();
    api.then(({ server }) => server.emit("request", req, res)).catch(next);
  });
};
