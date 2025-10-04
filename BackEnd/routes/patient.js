const express = require("express");
const router = express.Router();
const {protect } = require("../middleware/auth");
const {
    RegisterPatient,
    LoginPage,
    Profile,
    UpdateProfile,
    DeletePatient,
    BookSlot,
    AddReview,
    ViewAppointments,
    GetDoctors,
    GetAvailableSlots,
    ViewParticularDoctor,
    CancelSlot,
    Payment_setup,
    GetNotifications,
    GetChatHistory
} =require("../Controllers/Patient");
router.post("/register", RegisterPatient);
router.post("/login", LoginPage);

router.get("/doctors", GetDoctors);
router.get("/doctors/:id", ViewParticularDoctor);
router.get("/doctors/:doctorId/slots", GetAvailableSlots);

router.get("/profile", protect, Profile); 

router.post("/appointments/book", protect, BookSlot);
router.get("/appointments", protect, ViewAppointments);
router.post("/appointments/cancel", protect, CancelSlot); 

router.post("/reviews", protect, AddReview);
router.post("/payment", protect, Payment_setup);
router.get("/notifications", protect, GetNotifications);
router.get("/chat/:doctorId", protect, GetChatHistory);


module.exports = router;
