// Minimal zero-dependency static server for local preview: `npm run serve`.
// Production hosting is a static host (Cloudflare Pages / Netlify / GitHub Pages);
// this file is for local development only.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL(".", import.meta.url));
const PORT = Number(process.env.PORT) || 5173;

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
};

const server = createServer(async (req, res) => {
  try {
    const urlPath = decodeURIComponent((req.url || "/").split("?")[0]);
    const rel = normalize(urlPath === "/" ? "index.html" : urlPath.replace(/^\/+/, ""));
    if (rel.startsWith("..")) {
      res.writeHead(403).end("Forbidden");
      return;
    }
    const file = join(ROOT, rel);
    const body = await readFile(file);
    res.writeHead(200, { "content-type": TYPES[extname(file)] || "application/octet-stream" });
    res.end(body);
  } catch {
    res.writeHead(404, { "content-type": "text/plain" }).end("Not found");
  }
});

server.listen(PORT, () => {
  console.log(`TabRescue dev server: http://localhost:${PORT}`);
});
