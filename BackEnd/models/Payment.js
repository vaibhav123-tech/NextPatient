const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema({
  appointment: { type: mongoose.Schema.Types.ObjectId, ref: "Appointment" },

  patient: { type: mongoose.Schema.Types.ObjectId, ref: "Patient", required: true },

  doctor: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor", required: true },

  amount: { type: Number, required: true },

  paymentType: { type: String, enum: ["Slot", "Chat"], required: true },

  status: { type: String, enum: ["Pending", "Paid", "Failed", "Refunded"], default: "Pending" },

  paymentGatewayId: { type: String },
  
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Payment", paymentSchema);
