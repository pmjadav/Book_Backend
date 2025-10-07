const express = require("express");
const mongoose = require("mongoose");
const bookRoutes = require("./routes/bookRoutes"); // Import routes
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Allow all origins (for development)
app.use(cors());

// Or allow only Angular frontend
// app.use(cors({ origin: 'http://localhost:4200' }));

app.use(express.json()); // middleware to parse JSON

// Connect to MongoDB and Create a database 'LibDB' if it doesn't exist
mongoose.connect('mongodb://127.0.0.1:27017/LibDB')
  .then(() => console.log('MongoDB connected successfully!'))
  .catch(err => console.error('MongoDB connection error:', err));


// --- Routes ---
app.use("/api/books", bookRoutes);

// --- Start Server ---
app.listen(PORT, () => 
    console.log(`Server running on http://localhost:${PORT}`)
);
