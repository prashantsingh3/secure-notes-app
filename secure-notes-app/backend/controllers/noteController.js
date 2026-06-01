const Note = require("../models/Note");

async function getNotes(req, res, next) {
  try {
    const notes = await Note.find({ user: req.user.id })
      .sort({ createdAt: -1 })
      .lean();

    res.json({ notes });
  } catch (error) {
    next(error);
  }
}

async function createNote(req, res, next) {
  try {
    const { title, content } = req.body;

    const note = await Note.create({
      user: req.user.id,
      title,
      content,
    });

    res.status(201).json({
      message: "Note created",
      note,
    });
  } catch (error) {
    next(error);
  }
}

async function deleteNote(req, res, next) {
  try {
    const note = await Note.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }

    res.json({ message: "Note deleted", id: req.params.id });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getNotes,
  createNote,
  deleteNote,
};
