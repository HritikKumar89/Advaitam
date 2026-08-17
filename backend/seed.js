const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Project = require("./models/Project");
const Destination = require("./models/Destination");

dotenv.config();

const projects = [
  {
    name: "Advaitam 17",
    slug: "advaitam-17",
    tagline: "Premium Residences",
    description: "Where nature meets contemporary living.",
    imageUrl: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800",
    order: 1,
  },
  {
    name: "Advaitam Enclave",
    slug: "advaitam-enclave",
    tagline: "Luxury Villas",
    description: "Private spaces. Timeless lifestyle.",
    imageUrl: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800",
    order: 2,
  },
  {
    name: "Advaitam Resorts",
    slug: "advaitam-resorts",
    tagline: "Resort Living",
    description: "Rejuvenate. Reconnect. Rediscover.",
    imageUrl: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800",
    order: 3,
  },
];

const destinations = [
  {
    name: "Jim Corbett",
    highlight: "Nature's Finest",
    description: "A land of breathtaking beauty, thriving wildlife, and rising opportunities.",
    imageUrl: "https://images.unsplash.com/photo-1602088113235-229c19758e9d?w=1200",
    videoUrl: "",
  },
];

mongoose.connect(process.env.MONGO_URI).then(async () => {
  await Project.deleteMany({});
  await Destination.deleteMany({});
  await Project.insertMany(projects);
  await Destination.insertMany(destinations);
  console.log(`Seeded ${projects.length} projects and ${destinations.length} destination(s).`);
  mongoose.disconnect();
}).catch((err) => { console.error(err.message); process.exit(1); });
