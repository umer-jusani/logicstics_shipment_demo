// server.js (CommonJS)
const { createServer } = require("http");
const next = require("next");

const dev = false; // production on cPanel
const app = next({ dev });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  const server = createServer((req, res) => handle(req, res));
  const port = process.env.PORT || 3000; // Passenger sets PORT
  server.listen(port, () => {
    console.log("> Ready on port " + port);
  });
});
