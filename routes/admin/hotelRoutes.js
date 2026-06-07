const express = require("express");
const router = express.Router();
const Hotel = require("../../models/Hotel");

router.post("/", async (req, res) => {
  try {
    const hotel = new Hotel(req.body);
    await hotel.save();
    res.json({ success: true, hotel });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/", async (req, res) => {
  const hotels = await Hotel.find()
    .populate("state")
    .populate("district");
  res.json(hotels);
});

module.exports = router;
