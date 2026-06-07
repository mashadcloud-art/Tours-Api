const express = require('express');
const router = express.Router();
const destinationController = require('../controllers/destinationController');

// Define routes
// GET /api/destinations - Fetch all destinations
router.get('/', destinationController.getAllDestinations);

// POST /api/destinations - Create a new destination
router.post('/', destinationController.createDestination);

module.exports = router;

