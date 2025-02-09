//Used to store all the data updated by the users
//  What This Does:
//  Defines how delay reports are stored in MongoDB
//  Stores location (GPS) data for accuracy
//  Automatically adds a timestamp

const mongoose = require("mongoose");

const delaySchema = new mongoose.Schema({
  transportType: { type: String, required: true }, // Bus, Train, etc.
  route: { type: String, required: true },        // Route number or name
  delayTime: { type: Number, required: true },    // Delay in minutes
  reason: { type: String, required: true },       // Traffic, weather, accident, etc.
  location: {                                     // Optional: User-reported GPS location
    lat: Number,
    lon: Number
  },
  timestamp: { type: Date, default: Date.now }    // Auto-generate submission time
});

module.exports = mongoose.model("Delay", delaySchema);
