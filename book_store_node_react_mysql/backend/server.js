const http = require("http");
const { handleRoutes } = require("./routes/routes");
require("dotenv").config();

const server = http.createServer((req, res) => {

  // CORS
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.writeHead(200);
    res.end();
    return;
  }

  res.setHeader("Content-Type", "application/json");

  handleRoutes(req, res);
});

server.listen(process.env.PORT, () => {
  console.log("Server running on port " + process.env.PORT);
});