const express = require("express");
const router = express.Router();
const State = require("../../models/State");

// Add State
router.post("/", async (req, res) => {
  try {
    const state = new State({ name: req.body.name });
    await state.save();
    res.json({ success: true, state });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get All States
router.get("/", async (req, res) => {
  const states = await State.find();
  res.json(states);
});

module.exports = router;

