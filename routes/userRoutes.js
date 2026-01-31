const express = require('express');
const router = express.Router();

const User = require('../models/User');
const Counter = require('../models/Counter');

router.post('/register', async (req, res) => {
  try {
    //console.log(req.body); // ✅ inside route

    const {
      fullName,
      username,
      email,
      phone,
      password,
      confirmPassword
    } = req.body;

    if (password !== confirmPassword) {
      return res.status(400).json({
        message: 'Password and Confirm Password do not match'
      });
    }

    const counter = await Counter.findOneAndUpdate(
      { _id: 'userId' },
      { $inc: { seq: 1 } },
      { new: true, upsert: true }
    );

    if (!counter) {
      throw new Error("Counter not created");
    }

    const newUser = new User({
      _id: counter.seq,
      fullName,
      username,
      email,
      phone,
      password,
      loginStatus: true
    });

    await newUser.save();

    res.status(201).json({
  message: 'User registered successfully',
  user: {
    id: newUser._id,
    fullName: newUser.fullName,
    username: newUser.username,
    email: newUser.email,
    phone: newUser.phone,
    loginStatus: newUser.loginStatus,
    createdAt: newUser.createdAt
  }
});



  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
