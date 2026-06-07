const mongoose = require("mongoose");

const RestaurantSchema = new mongoose.Schema({
  name: String,
  state: { type: mongoose.Schema.Types.ObjectId, ref: "State" },
  district: { type: mongoose.Schema.Types.ObjectId, ref: "District" },
  address: String,
  phone: String,
  images: [String],
  location: {
    lat: Number,
    lng: Number
  }
});

module.exports = mongoose.model("Restaurant", RestaurantSchema);
