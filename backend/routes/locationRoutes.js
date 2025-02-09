//Location accuracy

const express = require("express");
const axios = require("axios");
const router = express.Router();

//Verify User's Location Using Google Maps API
router.post("/verify", async (req, res) => {
  try {
    const { lat, lon } = req.body;

    if (!lat || !lon) {
      return res.status(400).json({ error: "Latitude and Longitude are required" });
    }

    const GOOGLE_MAPS_API_KEY = process.env.GOOGLE_MAPS_API_KEY;
    const url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lon}&key=${GOOGLE_MAPS_API_KEY}`;

    const response = await axios.get(url);

    if (response.data.status === "OK") {
      res.status(200).json({
        message: "Location verified successfully",
        address: response.data.results[0].formatted_address,
      });
    } else {
      res.status(400).json({ error: "Could not verify location" });
    }
  } catch (error) {
    res.status(500).json({ error: "Error verifying location" });
  }
});

module.exports = router;
