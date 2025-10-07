const express = require('express');
const mongoose = require('mongoose');
const app = express();
const PORT = process.env.PORT || 3000;

// Connect to MongoDB and create a database 'BooksDB' if it doesn't exist
mongoose.connect('mongodb://127.0.0.1:27017/BooksDB')
  .then(() => console.log('MongoDB connected successfully!'))
  .catch(err => console.error('MongoDB connection error:', err));

const bookSchema = new mongoose.Schema({
  title: String,
  author: String,
});

// Create a simple model
const Book = mongoose.model('Book', bookSchema);

// Example route to add a book
app.get('/add-book', async (req, res) => {
  const newBook = new Book({
    title: 'Sample Book',
    author: 'John Doe',
  });

  await newBook.save(); // Add a new book document to 'books' collection
  res.send('Book added to the database!');
});

// Example route to fetch all books
app.get('/books', async (req, res) => {
  const books = await Book.find();
  res.json(books);
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
