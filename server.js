const http = require("node:http");
const fs = require("node:fs/promises");
const path = require("node:path");
const crypto = require("node:crypto");

const root = __dirname;
const staticRoot = path.join(root, "frontend");
const ordersFile = process.env.ORDERS_FILE || path.join(root, "orders.json");
const sessions = new Map();
const sessionLifetime = 8 * 60 * 60 * 1000;
let writes = Promise.resolve();

if (!process.env.ADMIN_USERNAME || !process.env.ADMIN_PASSWORD) {
  throw new Error("Set ADMIN_USERNAME and ADMIN_PASSWORD before starting the server.");
}

function sendJson(response, status, value) {
  response.writeHead(status, {"Content-Type":"application/json; charset=utf-8", "Cache-Control":"no-store"});
  response.end(JSON.stringify(value));
}

async function readJson(request) {
  let body = "";
  for await (const chunk of request) {
    body += chunk;
    if (Buffer.byteLength(body) > 1024 * 1024) {
      const error = new Error("Request body is too large.");
      error.status = 413;
      throw error;
    }
  }
  try {
    return JSON.parse(body);
  } catch {
    const error = new Error("Request body must be valid JSON.");
    error.status = 400;
    throw error;
  }
}

async function readOrders() {
  try {
    const contents = await fs.readFile(ordersFile, "utf8");
    const orders = JSON.parse(contents);
    if (!Array.isArray(orders)) throw new Error("Stored orders data is not an array.");
    return orders;
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }
}

function writeOrders(orders) {
  writes = writes.catch(() => {}).then(async () => {
    await fs.mkdir(path.dirname(ordersFile), {recursive:true});
    const temporaryFile = `${ordersFile}.${process.pid}.tmp`;
    await fs.writeFile(temporaryFile, JSON.stringify(orders), "utf8");
    await fs.rename(temporaryFile, ordersFile);
  });
  return writes;
}

function requireAdmin(request) {
  const token = (request.headers.authorization || "").replace(/^Bearer\s+/i, "");
  const expiresAt = sessions.get(token);
  if (!expiresAt || expiresAt <= Date.now()) {
    sessions.delete(token);
    return false;
  }
  return true;
}

function validOrder(order) {
  return order && typeof order === "object" && !Array.isArray(order) &&
    typeof order.customer === "string" && order.customer.trim().length > 0 &&
    Array.isArray(order.items);
}

const contentTypes = {
  ".css":"text/css; charset=utf-8",
  ".html":"text/html; charset=utf-8",
  ".ico":"image/x-icon",
  ".js":"text/javascript; charset=utf-8",
  ".json":"application/json; charset=utf-8",
  ".png":"image/png",
  ".svg":"image/svg+xml",
  ".webmanifest":"application/manifest+json"
};

async function serveStatic(request, response, pathname) {
  const requestedPath = pathname === "/" ? "/index.html" : decodeURIComponent(pathname);
  const file = path.resolve(staticRoot, `.${requestedPath}`);
  if (!file.startsWith(`${staticRoot}${path.sep}`) || requestedPath.split("/").includes(".git")) {
    response.writeHead(404);
    response.end("Not found");
    return;
  }
  try {
    const contents = await fs.readFile(file);
    response.writeHead(200, {
      "Content-Type":contentTypes[path.extname(file)] || "application/octet-stream",
      "X-Content-Type-Options":"nosniff"
    });
    response.end(request.method === "HEAD" ? undefined : contents);
  } catch (error) {
    if (error.code !== "ENOENT" && error.code !== "EISDIR") throw error;
    response.writeHead(404);
    response.end("Not found");
  }
}

const server = http.createServer(async (request, response) => {
  response.setHeader("Access-Control-Allow-Origin", "*");
  response.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, OPTIONS");
  response.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  if (request.method === "OPTIONS") {
    response.writeHead(204);
    response.end();
    return;
  }

  try {
    const url = new URL(request.url, "http://localhost");
    if (url.pathname === "/api/login" && request.method === "POST") {
      const credentials = await readJson(request);
      if (credentials.username !== process.env.ADMIN_USERNAME || credentials.password !== process.env.ADMIN_PASSWORD) {
        sendJson(response, 401, {error:"Invalid username or password."});
        return;
      }
      const token = crypto.randomBytes(32).toString("hex");
      sessions.set(token, Date.now() + sessionLifetime);
      sendJson(response, 200, {token});
      return;
    }

    if (url.pathname === "/api/orders") {
      if (request.method === "GET") {
        if (!requireAdmin(request)) {
          sendJson(response, 401, {error:"Administrator sign-in required."});
          return;
        }
        sendJson(response, 200, {orders:await readOrders()});
        return;
      }
      if (request.method === "POST") {
        const order = await readJson(request);
        if (!validOrder(order)) {
          sendJson(response, 400, {error:"An order must include a customer name and items."});
          return;
        }
        const orders = await readOrders();
        const savedOrder = {...order, id:crypto.randomBytes(8).toString("hex")};
        orders.unshift(savedOrder);
        await writeOrders(orders);
        sendJson(response, 201, {order:savedOrder});
        return;
      }
      if (request.method === "PUT") {
        if (!requireAdmin(request)) {
          sendJson(response, 401, {error:"Administrator sign-in required."});
          return;
        }
        const orders = await readJson(request);
        if (!Array.isArray(orders) || orders.some(order => !validOrder(order))) {
          sendJson(response, 400, {error:"Orders must be a list of valid orders."});
          return;
        }
        await writeOrders(orders);
        sendJson(response, 200, {orders});
        return;
      }
    }

    if (request.method !== "GET" && request.method !== "HEAD") {
      sendJson(response, 404, {error:"Not found."});
      return;
    }
    await serveStatic(request, response, url.pathname);
  } catch (error) {
    if (error.status) {
      sendJson(response, error.status, {error:error.message});
      return;
    }
    console.error("Request failed:", error);
    sendJson(response, 500, {error:"The request could not be completed."});
  }
});

const port = Number(process.env.PORT) || 3000;
server.listen(port, "0.0.0.0", () => console.log(`Tasty Bites server listening on ${port}`));
