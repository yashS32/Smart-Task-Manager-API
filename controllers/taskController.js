const Task = require("../models/Task");

exports.createTask = async (req, res) => {
  const task = await Task.create({ ...req.body, user: req.user });
  res.json(task);
};

exports.getTasks = async (req, res) => {
  res.json(await Task.find({ user: req.user }));
};

exports.updateTask = async (req, res) => {
  res.json(await Task.findByIdAndUpdate(req.params.id, req.body, { new: true }));
};

exports.deleteTask = async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
};

exports.getAnalytics = async (req, res) => {
  const tasks = await Task.find({ user: req.user });
  res.json({ total: tasks.length });
};
