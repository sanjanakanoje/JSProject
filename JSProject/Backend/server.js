const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let users = []; // simple memory storage

//REGISTER
app.post("/api/auth/register", (req, res) => {
  const { email, password } = req.body;

  const exist = users.find(u => u.email === email);

  if (exist) {
    return res.json({ message: "User already exists" });
  }

  users.push({ email, password });

  res.json({ message: "Registered successfully" });
});

//LOGIN
app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body;

  const user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    return res.json({ message: "!Register First" });
  }

  res.json({ message: "Login success", user });
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});