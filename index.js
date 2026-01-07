const express = require("express");
const app = express();

// Home route
function hello(req, res) {
  res.send("Hello");
}
app.get("/", hello);

// Hello with name
function helloname(req, res) {
  const name = req.params.name;
  res.send("Hello " + name);
}
app.get("/hello/:name", helloname);

// Addition route
function adding(req, res) {
  const num1 = parseInt(req.params.num1);
  const num2 = parseInt(req.params.num2);

  res.send("Sum is: " + (num1 + num2));
}
app.get("/add/:num1/:num2", adding);

// Server start
app.listen(3000, function () {
  console.log("Server running on http://localhost:3000");
});
