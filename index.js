const express = require('express');
const mongoose = require('mongoose');
const userRoutes = require('./routes/userRoutes');

const app = express();
app.use(express.json());

// Test route
app.get('/', (req, res) => {
  res.send('User Register API is running 🚀');
});

// CONNECT TO MONGODB
mongoose.connect("mongodb://127.0.0.1:27017/userdb")
.then(() => {
  console.log("MongoDB Connected Successfully");

  // Enable routes AFTER DB connection
  app.use('/api/users', userRoutes);

  app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
  });
})
.catch(err => console.error("MongoDB connection error:", err));
