/**
 * Fills an empty database with sample products and an admin account.
 *
 *   npm run seed            -> adds products only if the collection is empty
 *   npm run seed -- --reset -> deletes all products first
 *
 * Admin login comes from ADMIN_EMAIL / ADMIN_PASSWORD in .env
 */
import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcrypt";

import Product from "./models/Product";
import User from "./models/User";

const image = (text: string, bg: string) =>
  `https://placehold.co/600x800/${bg}/ffffff?text=${encodeURIComponent(text)}`;

const products = [
  { title: "Acrylic Paint Set (24 colors)", price: 29.99, category: "Paint", bg: "e76f51",
    description: "Fast-drying, water-based acrylics with rich pigment. Great on canvas, wood and paper." },
  { title: "Oil Paint Starter Kit", price: 44.5, category: "Paint", bg: "264653",
    description: "12 artist-grade oil colors with a palette knife and a mixing palette." },
  { title: "Watercolor Pan Set", price: 19.95, category: "Paint", bg: "2a9d8f",
    description: "36 vibrant half pans plus a refillable water brush, ideal for travel sketching." },
  { title: "Gouache Tubes (12 x 12ml)", price: 24.0, category: "Paint", bg: "8d5a97",
    description: "Opaque, matte finish colors that re-wet easily. Perfect for illustration." },
  { title: "Synthetic Brush Set (10 pcs)", price: 15.99, category: "Brushes", bg: "e9c46a",
    description: "Round, flat and filbert brushes that work with acrylic, oil and watercolor." },
  { title: "Stretched Canvas 40x50cm (3-pack)", price: 27.75, category: "Surfaces", bg: "6c757d",
    description: "Triple-primed cotton canvas on pine stretcher bars, ready to paint." },
  { title: "Watercolor Paper Pad A4", price: 12.49, category: "Surfaces", bg: "457b9d",
    description: "300gsm cold-pressed paper, 20 sheets, acid-free." },
  { title: "Wooden Table Easel", price: 34.9, category: "Accessories", bg: "a0522d",
    description: "Adjustable beech wood easel for canvases up to 60cm." },
  { title: "Spray Paint Matte Black", price: 7.5, category: "Paint", bg: "1d1d1d",
    description: "Quick-drying, indoor and outdoor spray paint for metal, wood and plastic." },
  { title: "Palette Knife Set (5 pcs)", price: 9.99, category: "Accessories", bg: "b5838d",
    description: "Stainless steel blades for mixing color and creating texture." },
];

async function run() {
  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI is missing. Create api/.env first.");
  }
  await mongoose.connect(process.env.MONGODB_URI);

  if (process.argv.includes("--reset")) {
    await Product.deleteMany({});
    console.log("Deleted existing products");
  }

  const count = await Product.countDocuments();
  if (count === 0) {
    await Product.insertMany(
      products.map(({ bg, ...p }) => ({ ...p, image: image(p.title, bg) }))
    );
    console.log(`Inserted ${products.length} products`);
  } else {
    console.log(`Products collection already has ${count} items, skipping`);
  }

  const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
  if (ADMIN_EMAIL && ADMIN_PASSWORD) {
    const existing = await User.findOne({ email: ADMIN_EMAIL.toLowerCase() });
    if (existing) {
      existing.role = "admin";
      await existing.save();
      console.log(`${ADMIN_EMAIL} is now an admin`);
    } else {
      await User.create({
        email: ADMIN_EMAIL,
        password: await bcrypt.hash(ADMIN_PASSWORD, 10),
        firstName: "Admin",
        role: "admin",
      });
      console.log(`Created admin user ${ADMIN_EMAIL}`);
    }
  }

  await mongoose.disconnect();
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
