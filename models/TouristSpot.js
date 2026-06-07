const mongoose = require("mongoose");

const TouristSpotSchema = new mongoose.Schema({
  name: String,
  state: { type: mongoose.Schema.Types.ObjectId, ref: "State" },
  district: { type: mongoose.Schema.Types.ObjectId, ref: "District" },
  description: String,
  images: [String],
  location: {
    lat: Number,
    lng: Number
  },
  entryFee: String,
  timings: String,
  bestSeason: String,
  routeMap: String,
  weather: Object
});

module.exports = mongoose.model("TouristSpot", TouristSpotSchema);
