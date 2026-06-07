const express = require("express");
const router = express.Router();
const Ride = require("../../models/Ride");

router.post("/", async (req, res) => {
  try {
    const ride = new Ride(req.body);
    await ride.save();
    res.json({ success: true, ride });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/", async (req, res) => {
  const rides = await Ride.find()
    .populate("state")
    .populate("district");
  res.json(rides);
});

module.exports = router;

