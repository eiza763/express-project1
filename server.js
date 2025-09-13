// server.js
const express = require("express");
const dotenv = require("dotenv").config();
const connectDB = require("./config/dbConnection");
const contactRouter = require("./routes/contactRoutes");
const userRouter = require("./routes/userRoutes");
const errorHandler = require("./middleware/errorHandler");

const app = express();
const port = process.env.PORT || 5001;


connectDB();

// Middleware
app.use(express.json()); 

// Routes
app.use("/api/contacts", contactRouter);
app.use("/api/users", userRouter);

// Root route
app.get("/", (req, res) => {
  res.send("Server is running...");
});


app.use(errorHandler);
//
app.get("/test-token", validateToken, (req, res) => {
  res.send("Middleware is working!");
});
// Server start
app.listen(port, () => {
  console.log(` Server running on port ${port}`);
});


