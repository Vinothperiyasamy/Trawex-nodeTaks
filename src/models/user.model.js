const db = require("../config/db");

exports.create = (data) => {
  return db.query("INSERT INTO users SET ?", data);
};

exports.getUser = (data) => {
  return db.query("SELECT * FROM users ?", data);
};
