const User = require('../models/User');

// All Users
exports.getAllUsers = async (req, res) => {
  try {
    const currentUserId = req.user.userId;

    const users = await User.find({ _id: { $ne: currentUserId } })
      .select('-password')
      .sort({ online: -1, firstname: 1 });

    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ msg: `Server error: ${error.message}` });
  }
};

// User By id
exports.getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.userId).select('-password');
    if (!user) {
      return res.status(404).json({ msg: 'User not found' });
    }

    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ msg: `Server error: ${error.message}` });
  }
};