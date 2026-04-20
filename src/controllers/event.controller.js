const Event = require("../models/event.model");

exports.createEvent = async (req, res) => {
  const { title, description, event_date } = req.body;
  const event = await Event.create(title, description, event_date);
  res.json(event);
};

exports.getEvents = async (req, res) => {
  const events = await Event.getAll();
  res.json(events);
};

exports.getEvent = async (req, res) => {
  const event = await Event.getById(req.params.id);
  res.json(event);
};