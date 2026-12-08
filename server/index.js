import { createHash, createHmac, randomBytes, randomUUID, scryptSync, timingSafeEqual } from "node:crypto";
import { createServer } from "node:http";
import { mkdir, readFile, rename, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { resourceCategories } from "../src/resourceCategories.js";
import { siteBasePath } from "../vite.config.js";

const projectRoot = fileURLToPath(new URL("../", import.meta.url));
const outputDirectory = path.join(projectRoot, "dist");
const deploymentBasePath = siteBasePath === "/" ? "" : siteBasePath.replace(/\/$/, "");
const sessionDurationSeconds = 12 * 60 * 60;
const maximumRequestBytes = 8 * 1024 * 1024;
const maximumImageCharacters = Math.ceil(5 * 1024 * 1024 * 4 / 3) + 128;
const mimeTypes = {
  ".css": "text/css; charset=utf-8",
  ".gif": "image/gif",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
};

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

async function loadLocalEnvironment() {
  let contents;
  try {
    contents = await readFile(path.join(projectRoot, ".env"), "utf8");
  } catch (error) {
    if (error.code === "ENOENT") return;
    throw error;
  }
  for (const line of contents.split(/\r?\n/)) {
    const match = line.trim().match(/^([A-Za-z_][A-Za-z0-9_]*)=(.*)$/);
    if (!match || process.env[match[1]] !== undefined) continue;
    const value = match[2].trim().replace(/^(['"])(.*)\1$/, "$2");
    process.env[match[1]] = value;
  }
}

await loadLocalEnvironment();

const storageDirectory = path.resolve(process.env.DATA_DIR || path.join(projectRoot, "data"));
const articlesFile = path.join(storageDirectory, "resources.json");
const ownerUsername = process.env.OWNER_USERNAME || "";
const ownerPassword = process.env.OWNER_PASSWORD || "";
const sessionSecret = process.env.SESSION_SECRET || "";
const ownerConfigured = Boolean(ownerUsername && ownerPassword.length >= 16 && sessionSecret.length >= 32);
const ownerPasswordSalt = ownerConfigured ? randomBytes(16) : null;
const ownerPasswordDigest = ownerConfigured ? scryptSync(ownerPassword, ownerPasswordSalt, 64) : null;
const loginAttempts = new Map();
let articles = [];
let mutationQueue = Promise.resolve();

function digest(value) {
  return createHash("sha256").update(value).digest();
}

function safeStringEquals(left, right) {
  return timingSafeEqual(digest(left), digest(right));
}

function sendJson(response, status, value, additionalHeaders = {}) {
  response.writeHead(status, {
    "Cache-Control": "no-store",
    "Content-Type": "application/json; charset=utf-8",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "X-Content-Type-Options": "nosniff",
    ...additionalHeaders,
  });
  response.end(JSON.stringify(value));
}

function verifySameOrigin(request) {
  const origin = request.headers.origin;
  const host = request.headers.host;
  if (!origin || !host) throw new HttpError(403, "This request must come from the website.");
  let originUrl;
  try {
    originUrl = new URL(origin);
  } catch {
    throw new HttpError(403, "This request must come from the website.");
  }
  if (!["http:", "https:"].includes(originUrl.protocol) || originUrl.host !== host) {
    throw new HttpError(403, "This request must come from the website.");
  }
}

function readCookie(request, name) {
  const cookieHeader = request.headers.cookie || "";
  for (const cookie of cookieHeader.split(";")) {
    const separator = cookie.indexOf("=");
    if (separator < 0 || cookie.slice(0, separator).trim() !== name) continue;
    try {
      return decodeURIComponent(cookie.slice(separator + 1).trim());
    } catch {
      return "";
    }
  }
  return "";
}

function createSessionToken() {
  const payload = `${Math.floor(Date.now() / 1000) + sessionDurationSeconds}.${randomBytes(32).toString("base64url")}`;
  const signature = createHmac("sha256", sessionSecret).update(payload).digest("base64url");
  return `${payload}.${signature}`;
}

function hasOwnerSession(request) {
  if (!ownerConfigured) return false;
  const token = readCookie(request, "amco_owner");
  const firstSeparator = token.indexOf(".");
  const secondSeparator = token.indexOf(".", firstSeparator + 1);
  if (firstSeparator < 1 || secondSeparator < 0) return false;
  const payload = token.slice(0, secondSeparator);
  const signature = token.slice(secondSeparator + 1);
  const expected = createHmac("sha256", sessionSecret).update(payload).digest("base64url");
  if (!safeStringEquals(signature, expected)) return false;
  const expiry = Number(payload.slice(0, firstSeparator));
  return Number.isSafeInteger(expiry) && expiry > Math.floor(Date.now() / 1000);
}

function ownerCookie(token, request) {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  return `amco_owner=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${sessionDurationSeconds}${secure}`;
}

function clearOwnerCookie(request) {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  return `amco_owner=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0${secure}`;
}

function requireOwner(request) {
  if (!ownerConfigured) throw new HttpError(503, "Owner login is not configured on this server.");
  if (!hasOwnerSession(request)) throw new HttpError(401, "Please sign in to manage resources.");
}

async function readJsonBody(request) {
  const contentType = request.headers["content-type"] || "";
  if (!contentType.toLowerCase().startsWith("application/json")) {
    throw new HttpError(415, "Send resource data as JSON.");
  }
  const chunks = [];
  let length = 0;
  for await (const chunk of request) {
    length += chunk.length;
    if (length > maximumRequestBytes) throw new HttpError(413, "The request is too large.");
    chunks.push(chunk);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    throw new HttpError(400, "The request body is not valid JSON.");
  }
}

function validateArticle(input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    throw new HttpError(400, "Enter resource details before saving.");
  }
  const title = typeof input.title === "string" ? input.title.trim() : "";
  const category = typeof input.category === "string" ? input.category : "";
  const summary = typeof input.summary === "string" ? input.summary.trim() : "";
  const body = typeof input.body === "string" ? input.body.trim() : "";
  const image = typeof input.image === "string" ? input.image : "";
  const imageAlt = typeof input.imageAlt === "string" ? input.imageAlt.trim() : "";
  const status = input.status === "published" ? "published" : input.status === "draft" ? "draft" : "";

  if (!title || title.length > 120) throw new HttpError(400, "Enter a title of 1–120 characters.");
  if (!resourceCategories.includes(category)) throw new HttpError(400, "Choose a valid resource category.");
  if (!summary || summary.length > 240) throw new HttpError(400, "Enter a short description of 1–240 characters.");
  if (!body || body.length > 200000) throw new HttpError(400, "Enter article text of up to 200,000 characters.");
  if (!status) throw new HttpError(400, "Choose whether to save this resource as a draft or publish it.");
  if (image.length > maximumImageCharacters || (image && !/^data:image\/(?:jpeg|png|webp|gif);base64,[A-Za-z0-9+/]+={0,2}$/.test(image))) {
    throw new HttpError(400, "Choose a valid JPG, PNG, WebP, or GIF image under 5 MB.");
  }
  if (imageAlt.length > 160) throw new HttpError(400, "Image description must be 160 characters or fewer.");
  return { title, category, summary, body, image, imageAlt: imageAlt || title, status };
}

async function loadArticles() {
  await mkdir(storageDirectory, { recursive: true });
  try {
    const contents = await readFile(articlesFile, "utf8");
    const parsed = JSON.parse(contents);
    if (!Array.isArray(parsed)) throw new Error("Resource storage must contain a JSON array.");
    return parsed;
  } catch (error) {
    if (error.code === "ENOENT") {
      await writeFile(articlesFile, "[]\n", "utf8");
      return [];
    }
    throw error;
  }
}

async function persistArticles(updatedArticles) {
  const temporaryFile = `${articlesFile}.${process.pid}.tmp`;
  try {
    await writeFile(temporaryFile, `${JSON.stringify(updatedArticles, null, 2)}\n`, "utf8");
    await rename(temporaryFile, articlesFile);
    articles = updatedArticles;
  } catch (error) {
    await import("node:fs/promises").then(({ rm }) => rm(temporaryFile, { force: true }));
    throw error;
  }
}

function withArticleMutation(operation) {
  const result = mutationQueue.then(operation);
  mutationQueue = result.then(() => undefined, () => undefined);
  return result;
}

function trackLoginFailure(ipAddress) {
  const now = Date.now();
  const current = loginAttempts.get(ipAddress) || { count: 0, startedAt: now };
  const updated = now - current.startedAt > 15 * 60 * 1000 ? { count: 1, startedAt: now } : { ...current, count: current.count + 1 };
  loginAttempts.set(ipAddress, updated);
  return updated.count >= 8;
}

function clearLoginFailures(ipAddress) {
  loginAttempts.delete(ipAddress);
}

async function handleApiRequest(request, response, url) {
  const { pathname } = url;
  if (pathname === "/api/resources" && request.method === "GET") {
    const published = articles
      .filter((article) => article.status === "published")
      .sort((left, right) => Date.parse(right.updatedAt) - Date.parse(left.updatedAt));
    sendJson(response, 200, { resources: published });
    return;
  }

  if (pathname === "/api/owner/session" && request.method === "GET") {
    sendJson(response, 200, { authenticated: hasOwnerSession(request) });
    return;
  }

  if (pathname === "/api/owner/login" && request.method === "POST") {
    verifySameOrigin(request);
    if (!ownerConfigured) throw new HttpError(503, "Owner login is not configured on this server.");
    const ipAddress = request.socket.remoteAddress || "unknown";
    if ((loginAttempts.get(ipAddress)?.count || 0) >= 8) throw new HttpError(429, "Too many sign-in attempts. Try again in 15 minutes.");
    const body = await readJsonBody(request);
    const username = typeof body?.username === "string" ? body.username : "";
    const password = typeof body?.password === "string" ? body.password : "";
    if (username.length > 256 || password.length > 1024) {
      const blocked = trackLoginFailure(ipAddress);
      throw new HttpError(blocked ? 429 : 401, blocked ? "Too many sign-in attempts. Try again in 15 minutes." : "The username or password is incorrect.");
    }
    const passwordDigest = scryptSync(password, ownerPasswordSalt, 64);
    const matches = safeStringEquals(username, ownerUsername) && timingSafeEqual(passwordDigest, ownerPasswordDigest);
    if (!matches) {
      const blocked = trackLoginFailure(ipAddress);
      throw new HttpError(blocked ? 429 : 401, blocked ? "Too many sign-in attempts. Try again in 15 minutes." : "The username or password is incorrect.");
    }
    clearLoginFailures(ipAddress);
    sendJson(response, 200, { authenticated: true }, { "Set-Cookie": ownerCookie(createSessionToken(), request) });
    return;
  }

  if (pathname === "/api/owner/logout" && request.method === "POST") {
    verifySameOrigin(request);
    sendJson(response, 200, { authenticated: false }, { "Set-Cookie": clearOwnerCookie(request) });
    return;
  }

  if (pathname === "/api/owner/resources" && request.method === "GET") {
    requireOwner(request);
    const ordered = [...articles].sort((left, right) => Date.parse(right.updatedAt) - Date.parse(left.updatedAt));
    sendJson(response, 200, { resources: ordered });
    return;
  }

  if (pathname === "/api/owner/resources" && request.method === "POST") {
    verifySameOrigin(request);
    requireOwner(request);
    const article = validateArticle(await readJsonBody(request));
    const savedArticle = await withArticleMutation(async () => {
      const now = new Date().toISOString();
      const created = { id: randomUUID(), ...article, createdAt: now, updatedAt: now };
      await persistArticles([created, ...articles]);
      return created;
    });
    sendJson(response, 201, { resource: savedArticle });
    return;
  }

  const resourceMatch = pathname.match(/^\/api\/owner\/resources\/([a-f0-9-]+)$/i);
  if (resourceMatch && request.method === "PUT") {
    verifySameOrigin(request);
    requireOwner(request);
    const article = validateArticle(await readJsonBody(request));
    const updatedArticle = await withArticleMutation(async () => {
      const current = articles.find((item) => item.id === resourceMatch[1]);
      if (!current) throw new HttpError(404, "This resource no longer exists.");
      const updated = { ...current, ...article, updatedAt: new Date().toISOString() };
      await persistArticles(articles.map((item) => item.id === updated.id ? updated : item));
      return updated;
    });
    sendJson(response, 200, { resource: updatedArticle });
    return;
  }

  if (resourceMatch && request.method === "DELETE") {
    verifySameOrigin(request);
    requireOwner(request);
    await withArticleMutation(async () => {
      const remaining = articles.filter((item) => item.id !== resourceMatch[1]);
      if (remaining.length === articles.length) throw new HttpError(404, "This resource no longer exists.");
      await persistArticles(remaining);
    });
    sendJson(response, 200, { deleted: true });
    return;
  }

  throw new HttpError(404, "This API endpoint was not found.");
}

async function serveStatic(request, response, url) {
  if (!["GET", "HEAD"].includes(request.method)) throw new HttpError(405, "This method is not allowed.");
  let decodedPath;
  try {
    decodedPath = decodeURIComponent(url.pathname);
  } catch {
    throw new HttpError(400, "The requested path is invalid.");
  }
  const sitePath = deploymentBasePath && (decodedPath === deploymentBasePath || decodedPath.startsWith(`${deploymentBasePath}/`))
    ? decodedPath.slice(deploymentBasePath.length) || "/"
    : decodedPath;
  const relativePath = path.normalize(sitePath).replace(/^[/\\]+/, "");
  const requestedPath = path.resolve(outputDirectory, relativePath);
  if (requestedPath !== outputDirectory && !requestedPath.startsWith(`${outputDirectory}${path.sep}`)) {
    throw new HttpError(403, "The requested path is not available.");
  }

  let filePath = requestedPath;
  let responseStatus = 200;
  try {
    const fileInfo = await stat(filePath);
    if (fileInfo.isDirectory()) filePath = path.join(filePath, "index.html");
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
    if (path.extname(relativePath)) throw new HttpError(404, "The requested file was not found.");
    filePath = path.join(outputDirectory, "404", "index.html");
    responseStatus = 404;
  }
  let contents;
  try {
    contents = await readFile(filePath);
  } catch (error) {
    if (error.code === "ENOENT") throw new HttpError(404, "Build the website before starting the production server.");
    throw error;
  }
  response.writeHead(responseStatus, {
    "Cache-Control": filePath.includes(`${path.sep}assets${path.sep}`) ? "public, max-age=31536000, immutable" : "no-cache",
    "Content-Type": mimeTypes[path.extname(filePath).toLowerCase()] || "application/octet-stream",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "X-Content-Type-Options": "nosniff",
  });
  response.end(request.method === "HEAD" ? undefined : contents);
}

articles = await loadArticles();

const server = createServer((request, response) => {
  const url = new URL(request.url || "/", `http://${request.headers.host || "localhost"}`);
  const handler = url.pathname.startsWith("/api/")
    ? handleApiRequest(request, response, url)
    : serveStatic(request, response, url);
  handler.catch((error) => {
    if (response.headersSent) {
      response.destroy(error);
      return;
    }
    if (!(error instanceof HttpError)) console.error("Request failed:", error);
    sendJson(response, error instanceof HttpError ? error.status : 500, {
      error: error instanceof HttpError ? error.message : "The server could not complete this request.",
    });
  });
});

const port = Number(process.env.PORT || 8787);
if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error("PORT must be a valid TCP port.");
server.listen(port, "0.0.0.0", () => {
  console.log(`AMCO website server listening on port ${port}.`);
  if (!ownerConfigured) console.error("Owner publishing is locked until OWNER_USERNAME, OWNER_PASSWORD, and SESSION_SECRET are configured.");
});
