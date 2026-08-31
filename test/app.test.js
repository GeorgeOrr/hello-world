import { test } from "node:test";
import assert from "node:assert/strict";
import { createApp } from "../src/app.js";

function startServer() {
  const app = createApp();
  return new Promise((resolve) => {
    const server = app.listen(0, "127.0.0.1", () => {
      const { port } = server.address();
      resolve({ server, baseUrl: `http://127.0.0.1:${port}` });
    });
  });
}

test("GET /api/health returns ok", async () => {
  const { server, baseUrl } = await startServer();
  try {
    const res = await fetch(`${baseUrl}/api/health`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.status, "ok");
    assert.equal(typeof body.uptime, "number");
  } finally {
    server.close();
  }
});

test("GET /api/greeting defaults to World", async () => {
  const { server, baseUrl } = await startServer();
  try {
    const res = await fetch(`${baseUrl}/api/greeting`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.message, "Hello, World!");
  } finally {
    server.close();
  }
});

test("GET /api/greeting uses the provided name", async () => {
  const { server, baseUrl } = await startServer();
  try {
    const res = await fetch(`${baseUrl}/api/greeting?name=Ada`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.message, "Hello, Ada!");
  } finally {
    server.close();
  }
});

test("GET / serves the HTML page", async () => {
  const { server, baseUrl } = await startServer();
  try {
    const res = await fetch(`${baseUrl}/`);
    assert.equal(res.status, 200);
    const text = await res.text();
    assert.match(text, /The Learning Place/);
  } finally {
    server.close();
  }
});
