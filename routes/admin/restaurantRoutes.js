const express = require("express");
const router = express.Router();
const Restaurant = require("../../models/Restaurant");

router.post("/", async (req, res) => {
  try {
    const restaurant = new Restaurant(req.body);
    await restaurant.save();
    res.json({ success: true, restaurant });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/", async (req, res) => {
  const restaurants = await Restaurant.find()
    .populate("state")
    .populate("district");
  res.json(restaurants);
});

module.exports = router;

