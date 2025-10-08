const { Server } = require("socket.io");
const jwt = require("jsonwebtoken");
const Chat = require('./models/Chat');

let io;
let onlineUsers={};
const initializeSocket =(server)=>{
    const io = new Server(server, {
    cors: {
        origin: "http://localhost:5173", // your React frontend
        methods: ["GET", "POST","PATCH"],
        credentials: true
    }
});
io.use((socket, next) => {
    const token = socket.handshake.auth.token;
    if (!token) {
        return next(new Error("Authentication error: No token provided."));
    }
    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if (err) {
            return next(new Error("Authentication error: Invalid token."));
        }
        socket.user = decoded; 
        next();
    });
});

io.on("connection", (socket) => {
    console.log("Socket connected:", socket.id);

    // Track users joining
    socket.on("join", (userId) => {
        onlineUsers[userId] = socket.id;
        console.log(`User ${userId} joined with socket ${socket.id}`);
    });

    // Messaging
    socket.on("send-messages", async ({ receiverId, message }) => {
        try {
            const senderId = socket.user.id;
            const senderRole = socket.user.role; 

            const patientId = senderRole === 'patient' ? senderId : receiverId;
            const doctorId = senderRole === 'doctor' ? senderId : receiverId;
            
            console.log("Saving to DB with PatientID:", patientId, "and DoctorID:", doctorId);

            const newMessage = {
                sender: senderRole.charAt(0).toUpperCase() + senderRole.slice(1), 
                message: message,
            };

            await Chat.findOneAndUpdate(
                { patient: patientId, doctor: doctorId },
                { $push: { messages: newMessage } },
                { upsert: true, new: true }
            );

            const receiverSocket = onlineUsers[receiverId];
            if (receiverSocket) {
                io.to(receiverSocket).emit("receiveMessage", {
                    senderId: senderId,
                    message: message
                });
            }
        } catch (error) {
            console.error("Error saving or sending message:", error);
        }
    });

    // Notifications
    socket.on("sendNotification", ({ userId, type, message }) => {
        const receiverSocket = onlineUsers[userId];
        if (receiverSocket) {
            io.to(receiverSocket).emit("receiveNotification", { type, message });
        }
    });

    // Appointment updates
    socket.on("appointmentUpdated", ({ appointmentId, status, patientId }) => {
        const patientSocket = onlineUsers[patientId];
        if (patientSocket) {
            io.to(patientSocket).emit("appointmentStatus", { appointmentId, status });
        }
    });

    socket.on("disconnect", () => {
        console.log("Socket disconnected:", socket.id);
        for (let userId in onlineUsers) {
            if (onlineUsers[userId] === socket.id) {
                delete onlineUsers[userId];
                break;
            }
        }
    });
});
}

module.exports = { initializeSocket, io: () => io, onlineUsers };