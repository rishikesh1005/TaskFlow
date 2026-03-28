const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const {validateRegisterData}= require("../utils/validation")

const register = async (req, res) => {
  try {
    validateRegisterData(req);

    const { name, email, password } = req.body;

    await User.create({ name, email, password });

    res.status(201).json({ message: "User created" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (user && (await bcrypt.compare(password, user.password))) {
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' });
    res.json({ token, role: user.role });
  } else {
    res.status(401).json({ message: "Invalid credentials" });
  }
};

module.exports = { register, login };