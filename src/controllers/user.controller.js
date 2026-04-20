const User = require("../models/user.model");

exports.createUser = async (req, res) => {
  const { name, email } = req.body;
  const user = await User.create(name, email);
  res.json(user);
};

exports.getUsers = async (req, res) => {
  const users = await User.getAll();
  res.json(users);
};