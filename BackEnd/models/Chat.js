const mongoose = require("mongoose");

const chatSchema = new mongoose.Schema({

  patient: { type: mongoose.Schema.Types.ObjectId, ref: "Patient", required: true },

  doctor: { type: mongoose.Schema.Types.ObjectId,
  ref: "Doctor", required: true },

  messages: [
    {
      sender: { type: String, enum: ["Patient", "Doctor"], required: true },

      message: { type: String, required: true },

      timestamp: { type: Date, default: Date.now }
    }
  ],
  
  isActive: { type: Boolean, default: true },
  
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Chat", chatSchema);
