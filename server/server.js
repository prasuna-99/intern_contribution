const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors()); //React development server and Express server run on different ports:
//CORS allows your frontend to make requests to your backend from a different origin.
app.use(express.json()); //express.json() allows Express to read that JSON data through req.body.

// Test route
app.get("/", (req, res) => {
  res.send("Express server is running!");
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
