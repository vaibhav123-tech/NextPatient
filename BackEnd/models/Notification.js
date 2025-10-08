const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema({
  patient: { type: mongoose.Schema.Types.ObjectId, ref: "Patient", required: true },
  doctor: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor" },
  appointment: { type: mongoose.Schema.Types.ObjectId, ref: "Appointment" },
  type: { type: String, enum: ["SlotAvailable", "MissedAppointment", "PaymentReminder","CancelledAppointment","AppointmentCompleted"], required: true },
  message: { type: String, required: true },
  isRead: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Notification", notificationSchema);
