const http = require("http");

const name = process.env.SERVICE_NAME || "unknown";
const port = process.env.PORT || 3000;

http
  .createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end(`Hello from ${name}\n`);
  })
  .listen(port, () => {
    console.log(`${name} listening on port ${port}`);
  });
