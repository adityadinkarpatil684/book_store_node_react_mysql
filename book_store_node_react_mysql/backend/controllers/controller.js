const { createUser, findUser, getBooks } = require("../models/model");

// Register
const register = (req, res, body) => {
  const { name, email, password } = body;

  createUser([name, email, password], () => {
    res.end(JSON.stringify({ message: "Registered Successfully" }));
  });
};

// Login
const login = (req, res, body) => {
  const { email, password } = body;

  findUser(email, password, (err, result) => {
    if (result.length > 0) {
      res.end(JSON.stringify({ success: true }));
    } else {
      res.end(JSON.stringify({ success: false }));
    }
  });
};

// Get Books
const books = (req, res) => {
  getBooks((err, data) => {
    res.end(JSON.stringify(data));
  });
};

module.exports = { register, login, books };