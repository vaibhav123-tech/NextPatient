const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/auth"); // Using the same middleware

const {
    RegisterDoctor,
    LoginDoctor,
    GetProfile,
    UpdateProfile,
    DeleteProfile,
    CreateSlot,
    SlotSchedule,
    SendNotificationForBeingLate,
    MarkAppointmentCompleted,
    NoShow,
    GetDoctorAppointments,
    CancelAppointment,
    GetConversations,
    GetDoctorChatHistory,
} = require("../Controllers/Doctor");

// --- PUBLIC ROUTES ---
router.post("/register", RegisterDoctor);
router.post("/login", LoginDoctor);

router.get("/profile", protect, GetProfile);
router.put("/profile", protect, UpdateProfile);
router.delete("/profile", protect, DeleteProfile);

router.post("/slots", protect, CreateSlot);
router.get("/schedule", protect, SlotSchedule);
router.get("/my-appointments" , protect,GetDoctorAppointments);

router.post("/appointments/:appointment_id/notify-late", protect, SendNotificationForBeingLate);
router.patch("/appointments/:appointment_id/complete", protect, MarkAppointmentCompleted);
router.patch("/appointments/:appointment_id/no-show", protect, NoShow);
router.patch("/appointments/:appointment_id/cancel",protect,CancelAppointment);
router.get("/conversations",protect,GetConversations);
router.get("/chat/:patientId", protect, GetDoctorChatHistory);

module.exports = router;
