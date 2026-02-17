import express from "express";
import User from "../models/player.js";

const router = express.Router();

// GET all users
router.get("/", async (req, res) => {
  const AllPlayers = await User.find();
  console.log(AllPlayers);
  res.status(200).json(AllPlayers);
});

// POST new user
router.post("/", (req, res) => {
  const { name } = req.body;
  const player = new User({ name: name });
  player.save();
  res.status(201).json(player);
});

//GET specific player by name
router.get("/:playerName", async (req, res) => {
  const { playerName } = req.params;
  console.log("player:", playerName);
  const player = await User.find({ name: playerName });
  res.status(200).json(player);
});

export default router;
