const express = require("express");
const app = express();
const bodyParser = require("body-parser");

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public")); // Serve static HTML files

app.use((req, res, next) => {
  console.log(`Incoming request: ${req.method} ${req.url}`);
  next();
});

app.post("/login", (req, res) => {
  const { username, password } = req.body;
  if (username === "testuser" && password === "password123") {
    res.status(200).json({ message: "Welcome testuser!" });
  } else {
    res.status(401).json({ message: "Invalid credentials" });
  }
});

app.get("/roles", (req, res) => res.json(["Admin", "User", "Guest"]));
app.get("/features", (req, res) => res.json(["Analytics", "Reports", "Notifications"]));
app.get("/plans", (req, res) => res.json(["Free", "Premium", "Enterprise"]));

const PORT = 3000;
// Bind to '0.0.0.0' to ensure accessibility from outside the container
app.listen(PORT, "0.0.0.0", () =>
  console.log(`Server running at http://0.0.0.0:${PORT}`)
);
