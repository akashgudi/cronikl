import express from "express";
import mongoose from "mongoose";
import helmet from "helmet";
import morgan from "morgan";
import cors from "cors";
import playerRoutes from "./api/playerRoutes.js";
import User from "./models/player.js";

const mongoAtlasUri =
  "mongodb+srv://akashgudi_db_user:YBGLkRE2X4j0sZkN@midas-cluster-1.h3nb5gz.mongodb.net/?appName=midas-cluster-1";

mongoose
  .connect(mongoAtlasUri)
  .then(() => {
    console.log("Mongoose is connected to MongoDB Atlas");
  })
  .catch((err) => {
    console.error("Could not connect to MongoDB Atlas:", err);
  });

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(helmet()); // Security
app.use(cors()); // Enable CORS
app.use(morgan("dev")); // Logging
app.use(express.json()); // Body parser

// Basic Health Check Route
app.get("/health", (req, res) => {
  res.status(200).json({ status: "OK", uptime: process.uptime() });
});

app.get("/add-cat", async (req, res) => {
  const fluffy = new Kitten({ name: "fluffy" });
  await fluffy.save();
  fluffy.speak();
  res.status(200).json({ status: "OK", uptime: process.uptime() });
});

app.get("/find-cat/:catName", async (req, res) => {
  const { catName } = req.params;
  const cats = await Kitten.find({ name: catName });
  console.log(cats);
  res.status(200).json({ status: "OK", uptime: catName });
});

app.get("/all-cat", async (req, res) => {
  const kittens = await Kitten.find();
  console.log(kittens);
  res.status(200).json({ status: "OK", uptime: process.uptime() });
});
app.use("/player", playerRoutes);

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
