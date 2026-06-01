const express = require("express");

const authMiddleware = require("../middleware/authMiddleware");
const {
  getNotes,
  createNote,
  deleteNote,
} = require("../controllers/noteController");
const {
  createNoteValidator,
  deleteNoteValidator,
} = require("../validators/noteValidators");
const validateRequest = require("../middleware/validateRequest");

const router = express.Router();

router.get("/notes", authMiddleware, getNotes);
router.post("/notes", authMiddleware, createNoteValidator, validateRequest, createNote);
router.delete("/notes/:id", authMiddleware, deleteNoteValidator, validateRequest, deleteNote);

module.exports = router;
