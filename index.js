const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Data
let gates = [
  { place: "Ballari Gate", status: "Open" },
  { place: "Hospet Gate", status: "Closed" },
  { place: "Sandur Gate", status: "Open" }
];

// Get data
app.get("/gates", (req, res) => {
  res.json(gates);
});

// Update status
app.post("/update", (req, res) => {
  let index = req.body.index;

  gates[index].status =
    gates[index].status === "Open" ? "Closed" : "Open";

  res.json({ message: "Updated" });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});const users = [
  { username: "admin", password: "1234" }
];

app.post('/login', (req, res) => {
  const { username, password } = req.body;

  const user = users.find(u => 
    u.username === username && u.password === password
  );

  if (user) {
    res.json({ message: "Login Successful" });
  } else {
    res.status(401).json({ message: "Invalid Credentials" });
  }
});const mongoose = require("mongoose");mongoose.connect("mongodb://127.0.0.1:27017/railwayDB")
.then(() => {
    console.log("✅ MongoDB Connected");
})
.catch((err) => {
    console.log("❌ Error:", err);
});