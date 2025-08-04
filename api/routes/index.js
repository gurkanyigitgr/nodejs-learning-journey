var express = require("express");
var router = express.Router();

module.exports = router;

const fs = require("fs");

let routes = fs.readdirSync(__dirname);

for (let route of routes) {
  if (route !== "index.js" && route.includes(".js")) {
    router.use("/" + route.replace(".js", ""), require("./" + route));
  }
}

module.exports = router;
