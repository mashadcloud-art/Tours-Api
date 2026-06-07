const express = require("express");
const router = express.Router();
const District = require("../../models/District");

// Add District
router.post("/", async (req, res) => {
  try {
    const district = new District({
      name: req.body.name,
      state: req.body.state
    });
    await district.save();
    res.json({ success: true, district });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get All Districts
router.get("/", async (req, res) => {
  const districts = await District.find().populate("state");
  res.json(districts);
});

module.exports = router;
