const mongoose = require("mongoose");

// Define the schema
const bookSchema = new mongoose.Schema({
  title: String,
  author: String,
  genres: [String],
  year: Number,
  price: Number,
  stock: Number,
  ratings: [Number]
});

// Export the model
module.exports = mongoose.model("Book", bookSchema);
