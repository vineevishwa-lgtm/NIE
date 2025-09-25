import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";

// Create an Express app
const app = express();

// Load environment variables from .env file
dotenv.config();

// Middleware to parse JSON bodies**
app.use(express.json());

// Set the port from environment variables or default to 7000
const PORT = process.env.PORT || 7000;

// Get the MongoDB connection URL from environment variables
const MONGOURL = process.env.MONGO_URL;

// Connect to MongoDB and start the server
mongoose.connect(MONGOURL).then(() => {
  console.log("Database connected successfully.");
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
});

// Define user schema
const userSchema = new mongoose.Schema({
  name: String,
  age: Number,
  branch:String,
  subject:[String],
});

// Create a Mongoose model called "UserModel" based on the userSchema
const UserModel = mongoose.model("secD", userSchema, "secD");

//Route to get the users -
app.get("/getUsers", async (req, res) => {
  // Await fetching all user data from the database using the UserModel
  const userData = await UserModel.find();
  // Send the user data as a JSON response
  res.json(userData);
});

// Create a new user
app.post("/users", async (req, res) => {
  console.log("📩 POST /users hit with body:", req.body);

  const { name, age, branch, subject } = req.body;

  // Basic validation
  if (!name || !age) {
    return res.status(400).json({
      success: false,
      message: "Name and age are required fields",
    });
  }

  try {
    const newUser = new UserModel({ name, age, branch, subject });
    await newUser.save();
    res.status(201).json({
      success: true,
      message: "User created successfully",
      data: newUser,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Catch-all 404
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});