const User = require('../models/User');
const bcrypt = require('bcryptjs');
const { Resend } = require('resend');
require('dotenv').config();
const s3 = require("../config/r2");
const { PutObjectCommand, DeleteObjectCommand } = require("@aws-sdk/client-s3");
const { slugifyFileName } = require('../utils');
const { generateToken } = require('../services');
const resend = new Resend(process.env.RESEND_API_KEY);

// Register
exports.register = async (req, res) => {
  const { email, password } = req.body;

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ msg: 'Email already registered' });
    }

    let avatarUrl = null;

    if (req.file) {
      const safeName = slugifyFileName(req.file.originalname);
      const fileName = `pupils/${Date.now()}-${safeName}`;

      await s3.send(
        new PutObjectCommand({
          Bucket: process.env.CLOUDFLARE_BUCKET,
          Key: fileName,
          Body: req.file.buffer,
        })
      );

      const url = `${process.env.CLOUDFLARE_PUBLIC_URL}/${fileName}`;
      avatarUrl = url;
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await User.create({
      ...req.body,
      email,
      avatar: avatarUrl,
      password: hashedPassword
    });

    res.status(201).json({
      msg: 'User created successfully.',
    });
  } catch (error) {
    res.status(500).json({ msg: `Server error: ${error.message}` });
  }
};


// Login
exports.login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ msg: 'User not found' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(401).json({ msg: 'Invalid email or password' });

    user.online = true;
    user.lastSeen = new Date();
    await user.save();

    const token = generateToken(res, user);

    res.status(200).json({
      msg: 'Login successful',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        avatar: user.avatar,
        online: user.online,
      },
    });
  } catch (error) {
    res.status(500).json({ msg: `Server error: ${error.message}` });
  }
};

// Logout
exports.logout = async (req, res) => {
  try {
    res.cookie('token', '', {
      httpOnly: true,
      expires: new Date(0),
    });

    if (req.user?.userId) {
      await User.findByIdAndUpdate(req.user.userId, {
        online: false,
        lastSeen: new Date(),
      });
    }

    res.status(200).json({ msg: 'Logout successful' });
  } catch (error) {
    res.status(500).json({ msg: `Server error: ${error.message}` });
  }
};

// Profile
exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).select('-password');
    if (!user) return res.status(404).json({ msg: 'User not found' });
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ msg: `Server error: ${error.message}` });
  }
};
