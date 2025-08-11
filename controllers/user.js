const fs = require("fs");
const path = require("path");

const userFile = path.join(__dirname, "../data", "users.json");
function handleUserSubmit(req, res) {// user form submit cheyyumbo handle cheyyunna function
  let body = "";

  req.on("data", (chunk) => {// request body varunna data collect cheyyunnu
    body += chunk.toString(); // chunk convert to string
  });

  req.on("end", () => {
    try {
      const newUser = JSON.parse(body); // body JSON format aayi convert cheyyunnu
      console.log("User Submitted:", newUser);

      if (!fs.existsSync(userFile)) {
        fs.writeFileSync(userFile, "[]", "utf-8");//empty array json file create cheyyunnu
      }

      // already ulla users file ninnu read cheyyunnu
      const raw = fs.readFileSync(userFile, "utf-8");
      const users = JSON.parse(raw);

      // email already undoo 
      const exists = users.some(
        (user) => user.email.toLowerCase() === newUser.email.toLowerCase()
      );

      if (exists) {
        res.writeHead(409, { "Content-Type": "text/plain" });
        res.end("Email already exists");
        return;
      }

      // puthiya user add cheyyunnu
      users.push(newUser);

      // users.json update cheyyunnu
      fs.writeFileSync(userFile, JSON.stringify(users, null, 2), "utf-8");

      res.writeHead(200, { "Content-Type": "text/plain" });
      res.end("User saved successfully");
    } catch (err) {
      res.writeHead(400, { "Content-Type": "text/plain" });
      res.end("Invalid JSON data");
    }
  });
}

// ellaa users-um fetch cheyyunna function
function getAllUsers(req, res) {
  let users = [];

  if (fs.existsSync(userFile)) {
    const raw = fs.readFileSync(userFile, "utf-8");
    users = JSON.parse(raw); // existing users load cheyyunnu
  }

  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify(users)); // json format-il response tharum
}

// user info update cheyyunna function
function editUser(req, res) {
  let body = "";

  req.on("data", (chunk) => {
    body += chunk.toString();
  });

  req.on("end", () => {
    try {
      const { name, email, age, index } = JSON.parse(body); // update cheyyenda details

      // file undayillenkil create cheyyuka
      if (!fs.existsSync(userFile)) {
        fs.writeFileSync(userFile, "[]", "utf-8");
      }

      const raw = fs.readFileSync(userFile, "utf-8");
      const users = JSON.parse(raw);

      // vere oru user inte email aayirikkumo enn nokkunna check
      const emailExists = users.some(
        (user, i) =>
          i !== index && user.email.toLowerCase() === email.toLowerCase()
      );

      if (emailExists) {
        res.writeHead(409, { "Content-Type": "text/plain" });
        res.end("Email already exists");
        return;
      }

      // valid index aanenkil update cheyyuka
      if (index >= 0 && index < users.length) {
        users[index] = { name, email, age };
        fs.writeFileSync(userFile, JSON.stringify(users, null, 2), "utf-8");
        res.writeHead(200, { "Content-Type": "text/plain" });
        res.end("User updated");
      } else {
        res.writeHead(400, { "Content-Type": "text/plain" });
        res.end("Invalid user index");
      }
    } catch (err) {
      res.writeHead(400, { "Content-Type": "text/plain" });
      res.end("Invalid request data");
    }
  });
}

// user delete cheyyunna function
function deleteUser(req, res) {
  let body = "";

  req.on("data", (chunk) => {
    body += chunk.toString();
  });

  req.on("end", () => {
    const { index } = JSON.parse(body); // delete cheyyenda index
    const raw = fs.readFileSync(userFile, "utf-8");
    const users = JSON.parse(raw);

    users.splice(index, 1); // aa index user remove cheyyuka
    fs.writeFileSync(userFile, JSON.stringify(users, null, 2), "utf-8");

    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("User deleted");
  });
}

// export cheyyunnu
module.exports = {
  handleUserSubmit,
  getAllUsers,
  editUser,
  deleteUser,
};
