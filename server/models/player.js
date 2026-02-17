import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  // --- Basic Identity ---
  name: { type: String, required: true },
  class: { type: String, default: "Bard-Wizard" },
  level: { type: Number, default: 1 },
  totalXp: { type: Number, default: 0 },
  gold: { type: Number, default: 0 },

  // --- Core D&D Stats ---
  // These represent the 'bars' in your UI
  stats: {
    STR: { type: Number, default: 10 }, // Gym/Physical
    INT: { type: Number, default: 12 }, // Marketing/MBA Logic
    CHA: { type: Number, default: 12 }, // Networking/Job Apps
    CON: { type: Number, default: 10 }, // Health/Vaping Streak
    WIS: { type: Number, default: 10 }, // Mental Health/Sleep
    DEX: { type: Number, default: 10 }, // Efficiency
  },

  // --- Metadata ---
  createdAt: { type: Date, default: Date.now },
  lastLogin: { type: Date, default: Date.now },
});

// Middleware: Auto-calculate Level based on totalXp before saving
// userSchema.pre("save", function (next) {
//   // Simple Level Formula: Level = Floor(Square Root(XP / 100)) + 1
//   this.level = Math.floor(Math.sqrt(this.totalXp / 100)) + 1;
//   next();
// });

const User = mongoose.model("User", userSchema);
export default User;
