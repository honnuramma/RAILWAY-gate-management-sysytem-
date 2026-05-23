// Connect to Socket.io server
const socket = io();

// When connected
socket.on("connect", () => {
  console.log("Connected to server ✅");
});

// Receive real-time updates
socket.on("updateGate", (data) => {
  let output = "";

  // If no gates
  if (data.length === 0) {
    output = "<p>No gates added yet</p>";
  } else {
    data.forEach(gate => {
      output += `
        <div style="margin:10px; padding:10px; border:1px solid black;">
          <p><b>${gate.place}</b> - 
            <span style="color:${gate.status === 'OPEN' ? 'green' : 'red'}">
              ${gate.status}
            </span>
          </p>
          <button onclick="changeStatus('${gate.place}')">Change Status</button>
        </div>
      `;
    });
  }

  document.getElementById("gateList").innerHTML = output;
});

// Add new place
function addPlace() {
  const place = document.getElementById("placeInput").value;

  if (place === "") {
    alert("Enter place name");
    return;
  }

  socket.emit("addPlace", { place });

  document.getElementById("placeInput").value = "";
}

// Change gate status
function changeStatus(place) {
  let status = prompt("Enter status (OPEN/CLOSED)");

  if (!status) return;

  status = status.toUpperCase();

  if (status !== "OPEN" && status !== "CLOSED") {
    alert("Enter only OPEN or CLOSED");
    return;
  }

  socket.emit("changeStatus", {
    place: place,
    status: status
  });
}