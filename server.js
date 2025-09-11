const express = require("express");
const dotenv = require("dotenv").config();
const connectDB = require("./config/dbConnection");
const contactRouter = require("./routes/contactRoutes");
const userRouter = require("./routes/userRoutes");
const errorHandler = require("./middleware/errorHandler");
const app = express();
const port = process.env.PORT || 5001;
//  Connect to MongoDB
connectDB();
//  Middleware
app.use(express.json());
//  Routes
app.use("/api/contacts", contactRouter);
//app.use("/api/users", userRouter);
// Error handler
app.use(errorHandler);
app.listen(port, () => console.log(` Server running on port ${port}`));

{/*const express = require("express");
const dotenv = require("dotenv").config();
const contactRoutes = require("./routes/contactRoutes");
const userRoutes = require("./routes/userRoutes");

const app = express();
const port = process.env.PORT || 5001;

app.use(express.json());

// Routes
app.use("/api/contacts", contactRoutes);
app.use("/api/users", userRoutes);

app.listen(port, () => console.log(`Server running on port ${port}`));*/}

{/*const express = require("express");
const dotenv = require("dotenv").config();
const connectDB = require("./config/dbconnection");
const errorHandler = require("./middleware/errorHandler");
const contactRoutes = require("./routes/contactRoutes");
const userRoutes = require("./routes/userRoutes");

connectDB();

const app = express();
const port = process.env.PORT || 5001;

// Parse JSON body
app.use(express.json());

// Routes
app.use("/api/contacts", require("./routes/contactRoutes"));
app.use("/api/users", require("./routes/usersRoutes"));


// Error middleware
app.use(errorHandler);

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});*/}

{/*const express = require("express");
const dotenv = require("dotenv").config();
const connectDB = require("./config/dbConnection");  // <-- use actual file name

//const connectDB = require("./config/mongoose");
//const connectDB = require("./mongoose");
const errorHandler = require("./middleware/errorHandler");

// Connect to MongoDB
connectDB();

const app = express();
const port = process.env.PORT || 5001;

// Middleware
app.use(express.json());
app.use("/api/contacts", require("./routes/contactRoutes"));
app.use(errorHandler);

// Debug middleware (optional)
// app.use((req, res, next) => {
//   console.log(" Incoming Request:", req.method, req.url);
//   console.log("Headers:", req.headers);
//   console.log("Body (parsed):", req.body);
//   next();
// });

// Root route (optional)
// app.get("/", (req, res) => {
//   res.send("Welcome! Go to /api/contacts for JSON.");
// });

// Start server
app.listen(port, () => {
  console.log(` Server running at http://localhost:${port}`);
});*/}
