import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname } from "node:path";
import { fileURLToPath } from "node:url";

import { createUser, createSession, sanitizeUser, verifyPassword } from "./backend/lib/auth.mjs";
import { createUserEvent, filterEvents } from "./backend/lib/events.mjs";
import { createDataStore } from "./backend/lib/store.mjs";

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
};

export function createAppServer({ store = createDataStore() } = {}) {
  return createServer(async (request, response) => {
    try {
      const url = new URL(request.url, "http://localhost");

      if (url.pathname === "/api/health" && request.method === "GET") {
        return sendJson(response, 200, { ok: true });
      }

      if (url.pathname === "/api/events" && request.method === "GET") {
        const events = await store.listEvents();
        const filtered = filterEvents(events, {
          city: url.searchParams.get("city") || "",
          category: url.searchParams.get("category") || "",
          time: url.searchParams.get("time") || "all",
          search: url.searchParams.get("search") || "",
        });
        return sendJson(response, 200, { events: filtered });
      }

      if (url.pathname === "/api/auth/register" && request.method === "POST") {
        const body = await readJsonBody(request);
        const name = String(body.name || "").trim();
        const email = normalizeEmail(body.email);
        const password = String(body.password || "");

        if (!name || !email || password.length < 8) {
          return sendJson(response, 400, {
            error: "Name, E-Mail und ein Passwort mit mindestens 8 Zeichen sind erforderlich.",
          });
        }

        const state = await store.readState();
        if (state.users.some((user) => user.email === email)) {
          return sendJson(response, 409, { error: "Zu dieser E-Mail existiert bereits ein Konto." });
        }

        const user = createUser({ name, email, password });
        const session = createSession(user.id);

        state.users.push(user);
        state.sessions.push(session);
        await store.writeState(state);

        return sendJson(response, 201, {
          user: sanitizeUser(user),
          token: session.token,
        });
      }

      if (url.pathname === "/api/auth/login" && request.method === "POST") {
        const body = await readJsonBody(request);
        const email = normalizeEmail(body.email);
        const password = String(body.password || "");
        const state = await store.readState();
        const user = state.users.find((entry) => entry.email === email);

        if (!user || !verifyPassword(password, user.passwordHash)) {
          return sendJson(response, 401, { error: "Login fehlgeschlagen. Bitte Daten pruefen." });
        }

        const session = createSession(user.id);
        state.sessions = state.sessions.filter((entry) => new Date(entry.expiresAt) > new Date());
        state.sessions.push(session);
        await store.writeState(state);

        return sendJson(response, 200, {
          user: sanitizeUser(user),
          token: session.token,
        });
      }

      if (url.pathname === "/api/auth/session" && request.method === "GET") {
        const state = await store.readState();
        const session = findSession(state, getTokenFromRequest(request));

        if (!session) {
          return sendJson(response, 401, { error: "Keine aktive Sitzung." });
        }

        const user = state.users.find((entry) => entry.id === session.userId);
        if (!user) {
          return sendJson(response, 401, { error: "Sitzung ungueltig." });
        }

        return sendJson(response, 200, { user: sanitizeUser(user) });
      }

      if (url.pathname === "/api/auth/logout" && request.method === "POST") {
        const token = getTokenFromRequest(request);
        const state = await store.readState();
        state.sessions = state.sessions.filter((entry) => entry.token !== token);
        await store.writeState(state);
        return sendJson(response, 200, { ok: true });
      }

      if (url.pathname === "/api/events" && request.method === "POST") {
        const state = await store.readState();
        const session = findSession(state, getTokenFromRequest(request));

        if (!session) {
          return sendJson(response, 401, { error: "Bitte zuerst einloggen." });
        }

        const user = state.users.find((entry) => entry.id === session.userId);
        if (!user) {
          return sendJson(response, 401, { error: "Sitzung ungueltig." });
        }

        const body = await readJsonBody(request);
        const title = String(body.title || "").trim();
        const city = String(body.city || "").trim();
        const category = String(body.category || "").trim();
        const startsAt = String(body.startsAt || "").trim();
        const venue = String(body.venue || "").trim();
        const address = String(body.address || "").trim();
        const description = String(body.description || "").trim();

        if (!title || !city || !category || !startsAt || !venue || !description) {
          return sendJson(response, 400, { error: "Bitte alle Pflichtfelder fuer das Event ausfuellen." });
        }

        const event = createUserEvent({
          title,
          city,
          category,
          startsAt,
          venue,
          address,
          description,
          organizer: user.name,
        });

        state.userEvents.push(event);
        await store.writeState(state);
        return sendJson(response, 201, { event });
      }

      return serveStaticAsset(response, url.pathname);
    } catch (error) {
      console.error(error);
      return sendJson(response, 500, { error: "Interner Serverfehler." });
    }
  });
}

async function serveStaticAsset(response, pathname) {
  const normalizedPath = pathname === "/" ? "/index.html" : pathname;
  const absolutePath = new URL(`.${normalizedPath}`, import.meta.url);
  const extension = extname(normalizedPath);
  const contentType = MIME_TYPES[extension] || "application/octet-stream";
  const content = await readFile(absolutePath);
  response.writeHead(200, { "Content-Type": contentType });
  response.end(content);
}

function normalizeEmail(value) {
  return String(value || "").trim().toLowerCase();
}

function getTokenFromRequest(request) {
  const authorization = request.headers.authorization || "";
  if (authorization.startsWith("Bearer ")) {
    return authorization.slice("Bearer ".length);
  }
  return "";
}

function findSession(state, token) {
  if (!token) return null;
  const now = new Date();
  return state.sessions.find((entry) => entry.token === token && new Date(entry.expiresAt) > now) || null;
}

function sendJson(response, statusCode, payload) {
  response.writeHead(statusCode, { "Content-Type": "application/json; charset=utf-8" });
  response.end(JSON.stringify(payload));
}

async function readJsonBody(request) {
  const chunks = [];
  for await (const chunk of request) {
    chunks.push(chunk);
  }

  if (!chunks.length) {
    return {};
  }

  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.PORT || 4173);
  const server = createAppServer();
  server.listen(port, () => {
    console.log(`Stadtszene backend listening on http://127.0.0.1:${port}`);
  });
}
