// Built With Love - AbuiBrahim
import { createServer } from "node:http";
import next from "next";
import { WebSocketServer } from "ws";

const dev = process.env.NODE_ENV !== "production";
const port = Number(process.env.PORT || process.env.WS_PORT || 3000);
const app = next({ dev, hostname: "localhost", port });
const handler = app.getRequestHandler();
await app.prepare();
const server = createServer((req, res) => handler(req, res));
const wss = new WebSocketServer({ noServer: true });
server.on("upgrade", (request, socket, head) => {
  if (request.url !== "/ws") { socket.destroy(); return; }
  wss.handleUpgrade(request, socket, head, (ws) => wss.emit("connection", ws, request));
});
wss.on("connection", (ws) => {
  ws.send(JSON.stringify({ type: "ready", at: Date.now() }));
  ws.on("message", (raw) => {
    try {
      const message = JSON.parse(raw.toString());
      ws.send(JSON.stringify({ type: "ack", event: message.type ?? "unknown", at: Date.now() }));
    } catch { ws.send(JSON.stringify({ type: "error", message: "Invalid realtime payload" })); }
  });
});
server.listen(port, () => console.log(`Sori ready at http://localhost:${port}`));
