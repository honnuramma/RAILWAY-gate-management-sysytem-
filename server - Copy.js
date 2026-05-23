const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Sample Data (you can change)
let gates = []; // EMPTY

// 👉 Get all gates
app.get("/gates", (req, res) => {
    res.json(gates);
});

// 👉 Update gate status
app.post("/update", (req, res) => {
    let { id, status } = req.body;

    gates = gates.map(g =>
        g.id === id ? { ...g, status } : g
    );

    res.json({ message: "Updated successfully" });
});

app.listen(4000, () => {
    console.log("Server running on http://localhost:3000");
});

 const express = require("express");
const http = require("http");
const { Server } = require("socket.io");


const server = http.createServer(app);
const io = new Server(server);

app.use(express.json());
app.use(express.static("public")); // your frontend folder

let gateStatus = {
  Bangalore: "OPEN",
  Ballari: "CLOSED",
  Sandur: "OPEN"
};

// When client connects
io.on("connection", (socket) => {
  console.log("User connected");

  // Send current status
  socket.emit("updateGate", gateStatus);

  // Receive change from frontend
  socket.on("changeStatus", ({ location, status }) => {
    gateStatus[location] = status;

    // Send update to ALL users
    io.emit("updateGate", gateStatus);
  });
});

server.listen(3000, () => {
  console.log("Server running on port 3000");
});io.on("connection", (socket) => {
  console.log("User connected");

  // ✅ SEND DATA WHEN PAGE LOADS
  socket.emit("updateGate", gates);

  socket.on("addPlace", ({ place }) => {
    gates.push({ place, status: "OPEN" });
    io.emit("updateGate", gates);
  });

  socket.on("changeStatus", ({ place, status }) => {
    gates = gates.map(g =>
      g.place === place ? { ...g, status } : g
    );

    io.emit("updateGate", gates);
  });
});