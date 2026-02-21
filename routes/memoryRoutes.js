const express = require("express");
const multer = require("multer");
const cloudinary = require("../config/cloudinary");
const Memory = require("../models/Memory");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

// Multer setup (store file in memory)
const storage = multer.memoryStorage();
const upload = multer({ storage });

// Upload Memory
router.post("/", protect, upload.single("image"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No image uploaded" });
    }

    const result = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        { folder: "memory_vault" },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        }
      );
      stream.end(req.file.buffer);
    });

    const memory = await Memory.create({
      imageUrl: result.secure_url,
      caption: req.body.caption,
      mood: req.body.mood,
      unlockDate: req.body.unlockDate,
    });

    res.json(memory);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get("/all", protect, async (req, res) => {
  const memories = await Memory.find().sort({ createdAt: -1 });
  res.json(memories);
});

// Get All Memories (Protected)
router.get("/", protect, async (req, res) => {
  try {
    const today = new Date();

    // Get unlocked memories
    const unlocked = await Memory.find({
      unlockDate: { $lte: today }
    }).sort({ createdAt: -1 });

    // Count locked memories
    const lockedCount = await Memory.countDocuments({
      unlockDate: { $gt: today }
    });

    res.json({
      unlocked,
      lockedCount
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


module.exports = router;
