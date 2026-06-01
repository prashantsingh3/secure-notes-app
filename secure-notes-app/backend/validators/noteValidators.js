const { body, param } = require("express-validator");

const createNoteValidator = [
  body("title")
    .trim()
    .isLength({ min: 1, max: 120 })
    .withMessage("Title is required and must be less than 120 characters"),
  body("content")
    .isString()
    .isLength({ min: 1 })
    .withMessage("Encrypted note content is required"),
];

const deleteNoteValidator = [
  param("id").isMongoId().withMessage("Invalid note id"),
];

module.exports = {
  createNoteValidator,
  deleteNoteValidator,
};
