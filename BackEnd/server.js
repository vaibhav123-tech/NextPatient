const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectdb = require("./db/Connection"); 
const patient_routes = require("./routes/patient");
const doctor_routes = require("./routes/doctor");
const http = require("http");
const { Server } = require("socket.io");
const jwt = require("jsonwebtoken");
const Chat = require('./models/Chat');
const {initializeSocket} = require("./Socket");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
connectdb();
initializeSocket(server);

app.use('/patients', patient_routes);
app.use('/doctors', doctor_routes);

app.get('/', (req, res) => {
    console.log('started');
    res.send('api running');
});

// ---- SOCKET.IO SETUP ----


// ---- SERVER START ----
const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

