import express from "express";
import fs from "fs";
import { createServer } from "http";
import path from "path";
import { fileURLToPath } from "url";
import zlib from "zlib";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const COMPRESSIBLE_TYPES = /\.(html|css|js|mjs|json|xml|txt|svg|md)(\?.*)?$/i;

const KNOWN_STATIC_ROUTES = new Set([
  "/",
  "/kanpur",
  "/lucknow",
  "/about",
  "/contact",
  "/reviews",
  "/faq",
  "/pricing",
  "/terms",
  "/profiles",
  "/services",
  "/kanpur-escorts",
  "/lucknow-escorts",
]);

const KNOWN_PREFIX_ROUTES = [
  "/services/",
  "/kanpur/",
  "/lucknow/",
  "/areas/",
];

const KNOWN_SLUGS = new Set([
  "vip-escorts",
  "college-models",
  "independent",
  "luxury-escorts",
  "civil-lines",
  "swaroop-nagar",
  "govind-nagar",
  "kakadeo",
  "kidwai-nagar",
  "mall-road",
  "rawatpur",
  "shyam-nagar",
  "saket-nagar",
  "kanpur-cantt",
  "barra",
  "gomti-nagar",
  "hazratganj",
  "indira-nagar",
  "aliganj",
  "alambagh",
  "shaheed-path",
  "mahanagar",
  "gomti-nagar-extension",
  "amausi-airport",
]);

function isKnownRoute(reqPath: string): boolean {
  const normalized = reqPath === "/" ? "/" : reqPath.replace(/\/+$/, "");
  if (KNOWN_STATIC_ROUTES.has(normalized)) return true;
  for (const prefix of KNOWN_PREFIX_ROUTES) {
    if (normalized.startsWith(prefix)) {
      const slug = normalized.slice(prefix.length);
      return Boolean(slug) && !slug.includes("/") && KNOWN_SLUGS.has(slug);
    }
  }
  return false;
}

const LINK_HEADER =
  '</llms.txt>; rel="alternate"; type="text/markdown", </.well-known/mcp/server-card.json>; rel="describedby"; type="application/json"';

function buildRouteMarkdown(reqPath: string, staticPath: string): string {
  const llmsPath = path.join(staticPath, "llms.txt");
  if ((reqPath === "/" || reqPath === "") && fs.existsSync(llmsPath)) {
    return fs.readFileSync(llmsPath, "utf8");
  }
  const clean = reqPath.replace(/^\/+|\/+$/g, "");
  return [
    `# Totta Elite — ${clean || "Kanpur & Lucknow Escorts"}`,
    "",
    `Canonical URL: https://totta.kanpureliteservice.com/${clean}`,
    "",
    "Verified companion and escort directory for Kanpur & Lucknow.",
    "- Policy: 100% Cash on Arrival (Zero Advance Deposit)",
    "- Starting Rates: INR 5,000 (Short Time) | INR 10,000 (Dinner Date) | INR 18,000 (Full Night)",
    "- Helpline 1: +91 8523045235",
    "- Helpline 2: +91 9621326466",
    "- Full Directory: https://totta.kanpureliteservice.com/llms.txt",
    "",
  ].join("\n");
}

function compressionMiddleware(): express.RequestHandler {
  return (req, res, next) => {
    const acceptEncoding = req.headers["accept-encoding"] || "";
    const urlPath = req.path || "/";
    const isRouteOrAsset = !path.extname(urlPath) || COMPRESSIBLE_TYPES.test(urlPath);
    if (!isRouteOrAsset || req.method === "HEAD") {
      return next();
    }

    const useBr = acceptEncoding.includes("br");
    const useGzip = acceptEncoding.includes("gzip");
    if (!useBr && !useGzip) {
      return next();
    }

    const origSend = res.send.bind(res);
    const origSendFile = res.sendFile.bind(res);

    res.sendFile = (filePath: string, ...args: any[]) => {
      const ext = path.extname(filePath);
      if (ext && !COMPRESSIBLE_TYPES.test(filePath)) {
        return origSendFile(filePath, ...args);
      }
      fs.readFile(filePath, (err, data) => {
        if (err) {
          return origSendFile(filePath, ...args);
        }
        if (data.length < 1024) {
          res.type(ext || ".html");
          return origSend(data);
        }
        res.type(ext || ".html");
        res.setHeader("Vary", "Accept-Encoding");
        if (useBr) {
          zlib.brotliCompress(data, (zErr, compressed) => {
            if (zErr) return origSend(data);
            res.setHeader("Content-Encoding", "br");
            res.setHeader("Content-Length", compressed.length);
            res.end(compressed);
          });
        } else {
          zlib.gzip(data, (zErr, compressed) => {
            if (zErr) return origSend(data);
            res.setHeader("Content-Encoding", "gzip");
            res.setHeader("Content-Length", compressed.length);
            res.end(compressed);
          });
        }
      });
    };

    next();
  };
}

async function startServer() {
  const app = express();
  const server = createServer(app);

  app.use((_req, res, next) => {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("X-Frame-Options", "SAMEORIGIN");
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
    res.setHeader("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
    res.setHeader(
      "Content-Security-Policy",
      "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: https:; connect-src 'self' https://wa.me; frame-ancestors 'self'; base-uri 'self'; form-action 'self' https://wa.me"
    );
    next();
  });

  app.use(compressionMiddleware());

  // Serve static files from dist/public in production
  const staticPath =
    process.env.NODE_ENV === "production"
      ? path.resolve(__dirname, "public")
      : path.resolve(__dirname, "..", "dist", "public");

  // Serve Markdown before static HTML if an agent requests Accept: text/markdown
  app.use((req, res, next) => {
    if (
      req.method === "GET" &&
      req.headers.accept?.includes("text/markdown") &&
      isKnownRoute(req.path || "/")
    ) {
      res.setHeader("Link", LINK_HEADER);
      res.setHeader("Vary", "Accept, Accept-Encoding");
      res.setHeader("Content-Type", "text/markdown; charset=utf-8");
      res.setHeader("Cache-Control", "public, max-age=300");
      return res.send(buildRouteMarkdown(req.path || "/", staticPath));
    }
    next();
  });

  // Explicit MCP Server Card (SEP-1649) JSON response
  app.get("/.well-known/mcp/server-card.json", (_req, res) => {
    const cardPath = path.join(staticPath, ".well-known", "mcp", "server-card.json");
    if (fs.existsSync(cardPath)) {
      res.setHeader("Content-Type", "application/json; charset=utf-8");
      res.setHeader("Cache-Control", "public, max-age=3600");
      return res.sendFile(cardPath);
    }
    return res.status(404).json({ error: "MCP server card not found" });
  });

  app.use(
    express.static(staticPath, {
      maxAge: "1y",
      etag: true,
      lastModified: true,
      redirect: false,
      setHeaders: (res, filePath) => {
        if (filePath.endsWith(".html")) {
          res.setHeader("Cache-Control", "public, max-age=0, must-revalidate");
          res.setHeader("Link", LINK_HEADER);
          res.setHeader("Vary", "Accept, Accept-Encoding");
        } else if (filePath.match(/\.(avif|webp|jpg|jpeg|png|gif|ico|svg|woff2?|css|js)$/)) {
          res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
        }
      },
    })
  );

  // Content negotiation for agents (Accept: text/markdown), prerendered HTML, and real HTTP 404s
  app.get("*", (req, res) => {
    const reqPath = req.path || "/";

    // Unknown static files / API routes / missing routes -> real 404
    if (!isKnownRoute(reqPath)) {
      res.status(404);
      res.setHeader("Cache-Control", "no-store");
      if (reqPath.startsWith("/api/") || req.headers.accept?.includes("application/json")) {
        return res.json({ error: "Not Found", path: reqPath });
      }
      const notFoundPath = path.join(staticPath, "404.html");
      if (req.headers.accept?.includes("text/markdown")) {
        res.setHeader("Content-Type", "text/markdown; charset=utf-8");
        return res.send(`# 404 Not Found\n\nThe requested path \`${reqPath}\` does not exist.\n`);
      }
      if (fs.existsSync(notFoundPath)) {
        return res.sendFile(notFoundPath);
      }
      return res.sendFile(path.join(staticPath, "index.html"));
    }

    res.setHeader("Link", LINK_HEADER);
    res.setHeader("Vary", "Accept, Accept-Encoding");

    // Serve Markdown when an agent requests Accept: text/markdown
    if (req.headers.accept?.includes("text/markdown")) {
      res.setHeader("Content-Type", "text/markdown; charset=utf-8");
      res.setHeader("Cache-Control", "public, max-age=300");
      return res.send(buildRouteMarkdown(reqPath, staticPath));
    }

    const cleanPath = reqPath.replace(/^\/+|\/+$/g, "");
    if (cleanPath) {
      const prerenderedPath = path.join(staticPath, cleanPath, "index.html");
      if (fs.existsSync(prerenderedPath)) {
        res.setHeader("Cache-Control", "public, max-age=0, must-revalidate");
        return res.sendFile(prerenderedPath);
      }
    }
    res.setHeader("Cache-Control", "public, max-age=0, must-revalidate");
    res.sendFile(path.join(staticPath, "index.html"));
  });

  const port = process.env.PORT || 3000;

  server.listen(port, () => {
    console.log(`Server running on http://localhost:${port}/`);
  });
}

startServer().catch(console.error);
