const { register, login, books } = require("../controllers/controller");

const handleRoutes = (req, res) => {
  let body = "";

  req.on("data", chunk => body += chunk);

  req.on("end", () => {
    body = body ? JSON.parse(body) : {};

    if (req.url === "/register" && req.method === "POST") {
      register(req, res, body);
    }
    else if (req.url === "/login" && req.method === "POST") {
      login(req, res, body);
    }
    else if (req.url === "/books" && req.method === "GET") {
      books(req, res);
    }
    else {
      res.end(JSON.stringify({ message: "Route not found" }));
    }
  });
};

module.exports = { handleRoutes };