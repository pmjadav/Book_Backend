const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, "Title is required"],
    minlength: [3, "Title must be at least 3 characters long"]
  },
  author: {
    type: String,
    required: [true, "Author is required"]
  },
  genres: {
    type: [String],
    validate: {
      validator: (arr) => arr.length > 0,
      message: "At least one genre is required"
    }
  },
  year: {
    type: Number,
    min: [1500, "Year must be later than 1500"],
    max: [new Date().getFullYear(), "Year cannot be in the future"]
  },
  price: {
    type: Number,
    required: [true, "Price is required"],
    min: [0, "Price cannot be negative"]
  },
  stock: {
    type: Number,
    min: [0, "Stock cannot be negative"],
    default: 0
  },
  ratings: {
    type: [Number],
    validate: {
      validator: (arr) => arr.every(num => num >= 1 && num <= 5),
      message: "Ratings must be between 1 and 5"
    }
  }
});

module.exports = mongoose.model("Book", bookSchema);
