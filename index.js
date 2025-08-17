require("dotenv").config();

const express = require("express");

const app = express();

const port = 3000;

app.get("/", (req, res) => {
  res.send("hello world");
});

app.get("/login", (req, res) => {
  res.send("login comfirm");
});
app.get("/youtube", (req, res) => { 
  res.send("<h2>Hello  whats up</h2>");
});
app.listen(process.env.PORT, () => {
  console.log(`succesfully running on port ${port}`);
});
