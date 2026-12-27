const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const port = Number(process.env.PORT) || 3000;
const pagePath = path.join(__dirname, "index.html");

const server = http.createServer((req, res) => {
  const pathname = new URL(req.url, `http://${req.headers.host || "localhost"}`).pathname;

  if ((req.method !== "GET" && req.method !== "HEAD") || (pathname !== "/" && pathname !== "/index.html")) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Not found");
    return;
  }

  fs.readFile(pagePath, (error, html) => {
    if (error) {
      res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Unable to load the game page");
      return;
    }

    res.writeHead(200, {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-cache"
    });
    res.end(req.method === "HEAD" ? undefined : html);
  });
});

server.listen(port, "0.0.0.0", () => {
  console.log(`Two Player Arena listening on port ${port}`);
});
