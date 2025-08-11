const http = require("http");
const path = require("path");
const fs = require("fs");
const url = require("url");
const {
  handleUserSubmit,
  getAllUsers,
  editUser,
  deleteUser,
} = require("./controllers/user");

http
  .createServer(function (req, res) {
    const myURL = new URL(req.url, `http://${req.headers.host}`);
    const reqUrl = myURL.pathname;
    console.log(req.method, reqUrl);
    if (reqUrl === "/favicon.ico") {
      res.writeHead(204);
      res.end();
      return;
    }

    if (req.method === "GET" && reqUrl === "/") {
      const filepath = path.join(__dirname, "public", "index.html");
      const ext = path.extname(filepath);

      const mimeTypes = {
        ".html": "text/html",
        ".css": "text/css",
        ".js": "application/javascript",
        ".json": "application/json",
      };
      const contentType = mimeTypes[ext] || "application/octet-stream";
      fs.readFile(filepath, (err, data) => {
        if (err) {
          res.writeHead(500, { "Content-Type": "text/plain" });
          res.end("Internel Server Error");
        } else {
          res.writeHead(200, { "Content-Type": contentType });
          res.end(data);
        }
      });
    } else if (req.method === "GET" && reqUrl === "/users") {
      getAllUsers(req, res);
    } else if (req.method === "POST" && reqUrl === "/edit") {
      editUser(req, res);
    } else if (req.method === "POST" && reqUrl === "/delete") {
      deleteUser(req, res);
    } else if (req.method === "POST" && reqUrl === "/submit") {
      handleUserSubmit(req, res);
    } else if (req.method === "GET") {
      const filePath = path.join(__dirname, "public", reqUrl);
      if (fs.existsSync(filePath)) {
        const ext = path.extname(filePath);
        const mimeTypes = {
          ".html": "text/html",
          ".css": "text/css",
          ".js": "application/javascript",
        };
        const contentType = mimeTypes[ext] || "application/octet-stream";
        fs.readFile(filePath, (err, data) => {
          if (err) {
            res.writeHead(500, { "Content-Type": "text/plain" });
            res.end("Internal Server Error");
          } else {
            res.writeHead(200, { "Content-Type": contentType });
            res.end(data);
          }
        });
      } else {
        res.writeHead(404, { "Content-Type": "text/plain" });
        res.end("File Not Found");
      }
    } else {
      res.writeHead(404, { "Content-Type": "text/plain" });
      res.end("Page Not Fount");
    }
  })
  .listen(1000, () => {
    console.log("Server is running at http://localhost:1000");
  });
