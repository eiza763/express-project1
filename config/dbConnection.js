
// mongoose.js
const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    
    const conn = await mongoose.connect(process.env.CONNECTION_STRING);
    console.log(`Database Connected: ${conn.connection.host}, ${conn.connection.name}`);

   // console.log("Database Connected:connect.connection.host,connect.connection.name ");
  } catch (err) {
    console.error("MongoDB connection failed:", err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
