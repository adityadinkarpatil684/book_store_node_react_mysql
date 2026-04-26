const db = require("../config");

// Register
const createUser = (data, callback) => {
  db.query(
    "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
    data,
    callback
  );
};

// Login
const findUser = (email, password, callback) => {
  db.query(
    "SELECT * FROM users WHERE email=? AND password=?",
    [email, password],
    callback
  );
};

// Books
const getBooks = (callback) => {
  db.query("SELECT * FROM books", callback);
};

module.exports = { createUser, findUser, getBooks };