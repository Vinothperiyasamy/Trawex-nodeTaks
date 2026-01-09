require("dotenv").config();
const express = require("express");
const path = require("path");

const app = express();

app.use(express.json());

// API routes
app.use("/api/users", require("./src/routes/user.routes"));

// Serve frontend HTML
app.use(express.static(path.join(__dirname, "public")));

module.exports = app;
