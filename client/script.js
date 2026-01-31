// connect to server
const socket = io("http://localhost:3000");

const messages = document.getElementById("messages");
const input = document.getElementById("input");

// receive message
socket.on("message", (data) => {
  const div = document.createElement("div");
  div.textContent = data;
  messages.appendChild(div);
});

// send message
function sendMessage() {
  if (input.value.trim() !== "") {
    socket.emit("message", input.value);
    input.value = "";
  }
}
