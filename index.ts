import { Hono } from "hono";
import { logger } from "hono/logger";
import { z } from "zod";

const html = Bun.file(new URL("./index.html", import.meta.url));

const GreetingQuery = z.object({
  name: z.string().trim().min(1).max(50).default("world"),
});

const app = new Hono();

app.use(logger());

app.get("/health", (c) =>
  c.json({ status: "ok", runtime: `Bun ${Bun.version}` }),
);

app.get("/api/hello", (c) => {
  const query = GreetingQuery.safeParse(c.req.query());
  if (!query.success) {
    return c.json(
      { error: query.error.issues[0]?.message ?? "Invalid query" },
      400,
    );
  }

  return c.json({ message: `Hello, ${query.data.name}!` });
});

app.get(
  "*",
  () =>
    new Response(html, {
      headers: { "content-type": "text/html; charset=utf-8" },
    }),
);

const server = Bun.serve({
  port: Number(process.env.PORT) || 3000,
  hostname: process.env.HOSTNAME || "0.0.0.0",
  fetch: app.fetch,
});

console.log(`Listening on http://${server.hostname}:${server.port}`);
