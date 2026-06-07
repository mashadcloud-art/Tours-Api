// This script uploads the Kerala Master JSON directly into your local database.
// Run this ONCE on your server by typing "node seed.js" in your terminal.

const mongoose = require('mongoose');
require('dotenv').config();

// Define schema so we can communicate structural uploads to MongoDB
const DistrictSchema = new mongoose.Schema({
  stateKey: String,
  stateName: String,
  city: String,
  alternativeCity: String,
  tagline: String,
  about: String,
  weather: Object,
  gallery: [String],
  seasons: Object,
  attractions: Array,
  hotels: Array,
  restaurants: Array,
  oneDayHustle: Object,
  didYouKnow: Array
});

const District = mongoose.model('District', DistrictSchema);

// Clean, validated structural data for Kerala
const keralaData = {
  stateKey: "kerala",
  stateName: "Kerala",
  city: "Munnar",
  alternativeCity: "Alleppey",
  tagline: "God's Own Country - Spices, Tranquil Canals & Tea Estates",
  about: "A sublime paradise of emerald mountains, Kerala is defined by its serene tea fields in Munnar and tranquil palm-fringed backwater canals in Alleppey. Rich in spice plantations, classical Kathakali art, and traditional wooden houseboats.",
  weather: {
    temp: "21.2 °C",
    condition: "Gentle Mist & Drizzle",
    icon: "cloud-rain",
    forecast: [
      { day: "Today", temp: "21°C", desc: "Misty Rain" },
      { day: "Tomorrow", temp: "23°C", desc: "Overcast Clouds" },
      { day: "Day After", temp: "22°C", desc: "Heavy Showers" }
    ]
  },
  gallery: [
    "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1516690561799-46d8f74f90f6?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?auto=format&fit=crop&w=600&q=80"
  ],
  seasons: {
    peak: {
      months: "September - March",
      title: "Winter & Cool Spice Harvest",
      temp: "14°C to 26°C",
      points: [
        "Delightfully chilly evenings in hill stations like Munnar & Wayanad",
        "Water levels are perfect for overnight luxury houseboat cruises in Alleppey",
        "Watch grand snake boat races and local Kathakali performances",
        "Perfect time to witness blooming tea valleys and pick cardamom pods"
      ]
    },
    moderate: {
      months: "June - August",
      title: "Vibrant Monsoon Season",
      temp: "18°C to 25°C",
      points: [
        "Primal nature in full glory: waterfalls cascade down rocky cliffs",
        "Widely recognized as the premier season for Ayurvedic rejuvenation therapies",
        "Experience romantic misty drives on winding Western Ghat passes",
        "Backwaters glow with neon green paddy fields along the edges"
      ]
    },
    off: {
      months: "April - May",
      title: "Warm Summer Season",
      temp: "26°C to 34°C",
      points: [
        "Ideal for trekking to higher cloud forests where it remains cool",
        "Exceptional coastal seafood and fresh toddy parlor delicacies",
        "Enjoy peaceful backwater lagoons devoid of tourist crowds",
        "Incredibly affordable rates across boutique eco-lodges & luxury resorts"
      ]
    }
  },
  attractions: [
    {
      id: "kl_att_1",
      title: "Eravikulam National Park",
      locality: "Rajamalai, Munnar Hills",
      cityType: "primary",
      rating: 4.7,
      reviews: "32.1k",
      desc: "Sanctuary home to the rare, endangered Nilgiri Tahr (mountain goat). It offers a panoramic 360-degree view of the tea estates blanketed in morning mist.",
      timing: "Opens at 07:30 am",
      category: "Tourist Places",
      image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "kl_att_2",
      title: "Lockhart Gap Viewpoint",
      locality: "Mattupetty Road, Munnar",
      cityType: "primary",
      rating: 4.6,
      reviews: "8.4k",
      desc: "A breathtaking cliffside vantage point offering bird's-eye views of Lockhart Valley's winding roads, blue mountains, and floating clouds.",
      timing: "Available 24 Hours",
      category: "Tourist Places",
      image: "https://images.unsplash.com/photo-1516690561799-46d8f74f90f6?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "kl_att_3",
      title: "Alleppey Houseboat Backwaters",
      locality: "Punnamada Jetty, Alappuzha",
      cityType: "secondary",
      rating: 4.8,
      reviews: "45.2k",
      desc: "Cruise along ancient labyrinthine canals lined with towering coconut palms inside a beautifully hand-crafted traditional Kettuvallam (wooden houseboat).",
      timing: "Available 24 Hours",
      category: "Tourist Places",
      image: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=600&q=80"
    }
  ],
  hotels: [
    {
      id: "kl_hot_1",
      title: "Blanket Hotel & Spa",
      locality: "Attukad Waterfalls Road, Munnar",
      cityType: "primary",
      rating: 4.7,
      reviews: "8.4k",
      price: "₹9,500/night",
      image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80"
    },
    {
      id: "kl_hot_2",
      title: "Kumarakom Lake Resort",
      locality: "Kottayam Backwaters, Near Alleppey",
      cityType: "secondary",
      rating: 4.9,
      reviews: "11.2k",
      price: "₹18,500/night",
      image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=400&q=80"
    }
  ],
  oneDayHustle: {
    tagline: "Unforgettable 24 Hours in Munnar & Surrounds",
    steps: [
      { time: "06:00 AM", spot: "Sunrise Trek at Lockhart Gap", desc: "Witness the golden sun breaking through deep fog layers over Munnar's vast valley slope." },
      { time: "09:30 AM", spot: "Tea Estate Walk & Museum Safari", desc: "Learn the intricate hand-processing techniques of rare orthodox tea leaves at the Tata Museum." },
      { time: "01:00 PM", spot: "Traditional Sadhya Meal on Banana Leaf", desc: "Feast on 24 gourmet vegetarian items, parboiled brown rice, and hot payasam with coconut milk." },
      { time: "03:30 PM", spot: "Elephant Junction Reserve Visit", desc: "Stroll along spice plantations with spice experts, tasting fresh cloves, vanilla, and green peppercorns." },
      { time: "06:30 PM", spot: "Kathakali Performance & Martial Arts Show", desc: "Enjoy a dramatic showcase of ancient dance-drama and Kalaripayattu, the oldest martial art." }
    ]
  },
  restaurants: [
    {
      id: "kl_rest_1",
      title: "Rapsy Restaurant",
      locality: "Main Bazaar, Munnar",
      cuisine: "Kerala Mountain Diner",
      cityType: "primary",
      rating: 4.3,
      reviews: "9.8k",
      famousFor: "Malabar Parotta & Beef Fry / Vegetable Stew",
      image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=400&q=80"
    },
    {
      id: "kl_rest_2",
      title: "Paragon Restaurant - Alleppey Hub",
      locality: "Recreation Ground, Alappuzha",
      cuisine: "Malabar Seafood & Biryani",
      cityType: "secondary",
      rating: 4.6,
      reviews: "42.0k",
      famousFor: "Malabar Mutton Biryani & Prawn Mango Curry",
      image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=400&q=80"
    }
  ],
  didYouKnow: [
    "Kerala is known as India's 'Spice Garden', having traded cardamoms, pepper, and cinnamon with ancient Sumerians, Greeks, and Romans.",
    "The massive houseboats (Kettuvallams) are bound together using coir knots and cashew-nut resin; not a single metal nail is used to build them.",
    "Munnar's iconic purple 'Neelakurinji' wild flower blooms collectively only once in 12 years, turning entire mountains into velvet violet fields.",
    "Ayurveda has been practiced continuously in Kerala for over 5,000 years, supported by the state's humid climate and luxury medicinal flora."
  ]
};

async function seedDatabase() {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/thozil_db';
    await mongoose.connect(mongoUri);
    console.log("Connected to local MongoDB...");

    // Delete existing Kerala records to avoid duplicates
    await District.deleteMany({ stateKey: "kerala" });

    // Insert the new clean data document
    await District.create(keralaData);

    console.log("🎉 Successfully seeded Kerala attractions, hotels, and restaurants to MongoDB!");
    process.exit(0);
  } catch (err) {
    console.error("❌ Error seeding database:", err);
    process.exit(1);
  }
}

seedDatabase();
