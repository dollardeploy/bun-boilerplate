const html = Bun.file(new URL("./index.html", import.meta.url));

const server = Bun.serve({
  port: Number(process.env.PORT) || 3000,
  hostname: process.env.HOSTNAME || "0.0.0.0",
  async fetch(req) {
    const { pathname } = new URL(req.url);

    if (pathname === "/health") {
      return Response.json({ status: "ok", runtime: `Bun ${Bun.version}` });
    }

    return new Response(html, {
      headers: { "content-type": "text/html; charset=utf-8" }
    });
  }
});

console.log(`Listening on http://${server.hostname}:${server.port}`);
