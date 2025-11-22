import Task from '../models/Task.js';

export const createTask = async (req, res, next) => {
  try {
    const task = await Task.create({ ...req.body, owner: req.userId });
    res.status(201).json(task);
  } catch (err) { next(err); }
};

export const getTasks = async (req, res, next) => {
  try {
    const tasks = await Task.find({ owner: req.userId }).sort('-createdAt');
    res.json(tasks);
  } catch (err) { next(err); }
};

export const getTask = async (req, res, next) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, owner: req.userId });
    if (!task) return res.status(404).json({ msg: 'Tarea no encontrada' });
    res.json(task);
  } catch (err) { next(err); }
};

export const updateTask = async (req, res, next) => {
  try {
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, owner: req.userId },
      req.body,
      { new: true, runValidators: true }
    );
    if (!task) return res.status(404).json({ msg: 'Tarea no encontrada' });
    res.json(task);
  } catch (err) { next(err); }
};

export const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, owner: req.userId });
    if (!task) return res.status(404).json({ msg: 'Tarea no encontrada' });
    res.status(204).end();
  } catch (err) { next(err); }
};
