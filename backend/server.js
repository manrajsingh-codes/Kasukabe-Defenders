const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const { attachRiskEngine } = require("./riskengine");
require("dotenv").config();

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

io.on("connection", (socket) => {
  console.log("✅ Frontend connected");
});

attachRiskEngine(io, process.env.PROVIDER_URL);

server.listen(process.env.PORT, () => {
  console.log(`🚀 Server running on port ${process.env.PORT}`);
});
