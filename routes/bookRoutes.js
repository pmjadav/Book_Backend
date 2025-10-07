const express = require("express");
const Book = require("../models/Book");  // Import model
const router = express.Router();

// Create a book
router.post("/", async (req, res) => {
  try {
    const book = new Book(req.body);
    await book.save();
    res.status(201).json(book); // 201 - Created
  } 
  catch (err) {
    res.status(400).json({ error: err.message }); // 400 - Bad Request
  }
});

// Get all books
router.get("/", async (req, res) => {
  const books = await Book.find();
  res.json(books);
});

// Get one book by ID
router.get("/:id", async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) 
        return res.status(404).json({ error: "Book not found" }); // 404 - Not Found
    res.json(book);
  } 
  catch (err) {
    res.status(400).json({ error: "Invalid ID" }); // 400 - Bad Request
  }
});

// Update a book
router.put("/:id", async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!book) 
        return res.status(404).json({ error: "Book not found" }); // 404 - Not Found
    res.json(book);
  } 
  catch (err) {
    res.status(400).json({ error: "Invalid ID" }); // 400 - Bad Request
  }
});

// Delete a book
router.delete("/:id", async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) 
        return res.status(404).json({ error: "Book not found" }); // 404 - Not Found
    res.json({ message: "Book deleted successfully" });
  } 
  catch (err) {
    res.status(400).json({ error: "Invalid ID" }); // 400 - Bad Request
  }
});

module.exports = router;
