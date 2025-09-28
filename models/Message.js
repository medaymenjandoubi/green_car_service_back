const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String, required: true },
  activity: { type: String, required: true, enum: ["vtc", "location","vente", "other"] },
  subject: { type: String, required: true },
  description: { type: String, required: true },
  rgpdConsent: { type: Boolean, required: true },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Message", messageSchema);
