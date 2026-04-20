const Registration = require("../models/registration.model");

exports.register = async (req, res) => {
  const { user_id, event_id } = req.body;
  const reg = await Registration.register(user_id, event_id);
  res.json(reg);
};

exports.getUserRegs = async (req, res) => {
  const data = await Registration.getUserRegistrations(req.params.user_id);
  res.json(data);
};

exports.cancel = async (req, res) => {
  const result = await Registration.cancel(req.params.id);
  res.json(result);
};