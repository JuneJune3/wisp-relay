import http from "node:http";
import pkg from "wisp-server-node";
const { WispServer } = pkg;

const wisp = new WispServer();
const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  // Health check endpoint
  if (req.url === "/health") {
    res.writeHead(200, {
      "Content-Type": "text/plain",
      "Access-Control-Allow-Origin": "*",
    });
    res.end("ok");
    return;
  }

  // CORS preflight
  if (req.method === "OPTIONS") {
    res.writeHead(204, {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Access-Control-Allow-Headers": "*",
    });
    res.end();
    return;
  }

  res.writeHead(200, {
    "Content-Type": "text/plain",
    "Access-Control-Allow-Origin": "*",
  });
  res.end("Wisp relay active");
});

server.on("upgrade", (req, socket, head) => {
  // Allow all origins for WebSocket upgrade
  wisp.routeRequest(req, socket, head);
});

server.listen(PORT, () => {
  console.log(`Wisp relay listening on port ${PORT}`);
});
