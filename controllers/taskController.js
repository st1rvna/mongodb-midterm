const Task = require('../models/Task');

exports.createTask = async (req, res) => {
    try {
        const task = new Task(req.body);
        await task.save();
        res.status(201).json(task);
    } catch (e) { res.status(400).send(e.message); }
};

exports.getAll = async (req, res) => {
    const order = req.query.sort === 'desc' ? -1 : 1;
    const tasks = await Task.find().sort({ createdAt: order });
    res.json(tasks);
};

exports.search = async (req, res) => {
    const tasks = await Task.find({ title: { $regex: req.query.q, $options: 'i' } });
    res.json(tasks);
};

exports.getStats = async (req, res) => {
    const stats = await Task.aggregate([
        { $group: { _id: "$status", count: { $sum: 1 } } }
    ]);
    res.json(stats);
};

exports.getOne = async (req, res) => res.json(await Task.findById(req.params.id));

exports.delete = async (req, res) => {
    await Task.findByIdAndDelete(req.params.id);
    res.status(204).send();
};