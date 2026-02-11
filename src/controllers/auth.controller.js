const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { v4: uuid } = require("uuid");
const { users } = require("../data/db");

const SECRET = "secret123";

exports.register = (req, res) => {
  const { username, password } = req.body;

  const exists = users.find(u => u.username === username);
  if (exists) return res.status(400).json({ message: "User exists" });

  const hashed = bcrypt.hashSync(password, 10);

  users.push({
    id: uuid(),
    username,
    password: hashed
  });

  res.json({ message: "Registered" });
};

exports.login = (req, res) => {
  const { username, password } = req.body;

  const user = users.find(u => u.username === username);
  if (!user) return res.status(404).json({ message: "User not found" });

  const ok = bcrypt.compareSync(password, user.password);
  if (!ok) return res.status(401).json({ message: "Wrong password" });

  const token = jwt.sign({ id: user.id }, SECRET);

  res.json({ token });
};

exports.SECRET = SECRET;
