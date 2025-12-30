const User = require("../models/user.model");

const createUser = async (req, res) => {
  const body = req.body;
  const response = await User.create(body);

  return res
    .status(200)
    .json({ message: "User created successfully", response });
};

const getUsers = async (req, res) => {
  const response = await User.find(); // all recods from db
  return res
    .status(200)
    .json({ message: "Users fetched successfully", data: response });
};

const getUserById = async (req, res) => {
  console.log(req);
  const id = req.params.id;
  const response = await User.findById(id);
  return res
    .status(200)
    .json({ message: "User fetched successfully", data: response });
};

const updateUser = async (req, res) => {
  const id = req.params.id;
  const body = req.body;
  await User.updateOne({ _id: id }, body);
  const user = await User.findById(id);
  return res
    .status(200)
    .json({ message: "User updated successfully", data: user });
};

const deleteUser = async (req, res) => {
  const id = req.params.id;
  await User.deleteOne({ _id: id });
  return res.status(200).json({ message: "User deleted successfully" });
};

module.exports = {
  createUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
};
