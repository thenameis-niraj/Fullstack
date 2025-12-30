const User = require("../models/user.model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const signUp = async (req, res) => {
  const { firstName, lastName, email, password, city } = req.body;  

  if (!firstName || !lastName || !email || !password || !city) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const existingUser = await User.findOne({ email });

  if (existingUser) {
    return res.status(400).json({ message: "User already exists" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    firstName: firstName,
    lastName: lastName,
    email: email,
    password: hashedPassword,
    city: city,
    role: "user",
  });

  return res
    .status(200)
    .json({ message: "User created successfully", data: user });
};

const login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  const user = await User.findOne({ email });
  if (!user) {
    return res.status(400).json({ message: "User not found" });
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    return res.status(400).json({ message: "Invalid password" });
  }

  const token = await generateToken(user.role, user._id, user.email);

  return res
    .status(200)
    .json({ message: "User logged in successfully", data: user, token });
};

const refreshToken = (req, res) => {
  const { refresh_token } = req.body;
  if (!refresh_token) {
    return res.status(400).json({ message: "Refresh token is required" });
  }

  jwt.verify(refresh_token, process.env.JWT_SECRET, async (err, decoded) =>  {
    if (err) {
      return res.status(400).json({ message: "Invalid refresh token" });
    }
    const { email } = decoded;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    const token = await generateToken(user.role, user._id, user.email);
    return res
      .status(200)
      .json({ message: "Token refreshed successfully", token: token });
  });
};

const logout = (req, res) => {};

const generateToken = async (role, sub, email) => {
  const [access_token, refresh_token] = await Promise.all([
    jwt.sign({ role, sub, email }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    }),

    jwt.sign({ role, sub, email }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    }),
  ]);
  return { access_token, refresh_token };
};

module.exports = {
  login,
  signUp,
  refreshToken,
};
