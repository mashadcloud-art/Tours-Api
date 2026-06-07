const express = require("express");
const router = express.Router();
const TouristSpot = require("../../models/TouristSpot");

// Add Tourist Spot
router.post("/", async (req, res) => {
  try {
    const spot = new TouristSpot(req.body);
    await spot.save();
    res.json({ success: true, spot });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get All Tourist Spots
router.get("/", async (req, res) => {
  const spots = await TouristSpot.find()
    .populate("state")
    .populate("district");
  res.json(spots);
});

module.exports = router;

