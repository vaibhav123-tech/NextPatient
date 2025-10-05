const mongoose = require("mongoose");

const slotSchema = new mongoose.Schema({
  doctor: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor", required: true },
  startTime: { type: Date, required: true },
  endTime: { type: Date, required: true },
  price: { type: Number, required: true },
  date:{type:Date},
  isBooked: { type: Boolean, default: false },
  bookedBy: { type: mongoose.Schema.Types.ObjectId, ref: "Patient" },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Slot", slotSchema);
