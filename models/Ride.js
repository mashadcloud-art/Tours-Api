const mongoose = require("mongoose");

const RideSchema = new mongoose.Schema({
  driverName: String,
  vehicleType: String,
  phone: String,
  state: { type: mongoose.Schema.Types.ObjectId, ref: "State" },
  district: { type: mongoose.Schema.Types.ObjectId, ref: "District" },
  location: {
    lat: Number,
    lng: Number
  }
});

module.exports = mongoose.model("Ride", RideSchema);
