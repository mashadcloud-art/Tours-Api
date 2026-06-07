const express = require("express");
const router = express.Router();
const upload = require("../../config/multer");

router.post("/", upload.single("image"), (req, res) => {
  try {
    res.json({
    success: true,
    url: req.file.path
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;

