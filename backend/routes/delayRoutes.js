const express = require("express");
const router = express.Router();
const Delay = require("../models/Delay");
const { predictDelay } = require("../ai/delayPrediction");

// Submit a new delay report
router.post("/", async (req, res) => {
  try {
    const { transportType, route, delayTime, reason, location } = req.body;
    const newDelay = new Delay({
      transportType,
      route,
      delayTime,
      reason,
      location,
    });

    await newDelay.save();
    res
      .status(201)
      .json({ message: "Delay reported successfully", data: newDelay });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Fetch all delay reports
router.get("/", async (req, res) => {
  try {
    const delays = await Delay.find().sort({ timestamp: -1 });
    res.status(200).json(delays);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete an outdated delay report
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await Delay.findByIdAndDelete(id);
    res.status(200).json({ message: "Delay report deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ***AI*** POST: Predict delay based on traffic & weather
router.post("/predict", async (req, res) => {
  try {
    const { weather, traffic } = req.body;

    if (!weather || !traffic) {
      return res.status(400).json({ error: "Missing input data" });
    }

    const estimatedDelay = await predictDelay(weather, traffic);
    res.json({
      delay: estimatedDelay,
      message: `Estimated delay: ${estimatedDelay} mins`,
    });
  } catch (error) {
    res.status(500).json({ error: "AI Prediction Error" });
  }
});

module.exports = router;
