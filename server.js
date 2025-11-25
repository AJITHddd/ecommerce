const express = require("express");
const app = express();
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./config/db");

const PORT = process.env.PORT || 5000;

// Middlewares
app.use(cors()); // <-- Apply CORS globally
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static("public"));

// Connect to MongoDB
connectDB(); // <-- uncomment if you want to connect to DB

// Routes
app.use("/api/items", require("./routes/items"));
app.use("/api/payment", require("./routes/payment"));

// Start server
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
