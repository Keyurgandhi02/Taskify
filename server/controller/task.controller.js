const Task = require("../model/task.model");
const Activity = require("../model/activity.model");

// Create New Task
exports.createTask = async (req, res) => {
  try {
    const { title, description, status, tags } = req.body;

    const task = await Task.create({
      title,
      description,
      status,
      tags,
    });

    await Activity.create({
      taskId: task._id,
      action: "created",
    });

    res.status(201).json(task);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get Task
exports.getTasks = async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Change Status of task
exports.updateTaskStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    const oldStatus = task.status;

    task.status = status;
    await task.save();

    await Activity.create({
      taskId: task._id,
      action: "status_changed",
      oldStatus,
      newStatus: status,
    });

    res.json(task);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Fetching Activity Feed
exports.getActivities = async (req, res) => {
  try {
    const activities = await Activity.find()
      .populate("taskId", "title")
      .sort({ createdAt: -1 });

    res.json(activities);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Stats API
exports.getTaskStats = async (req, res) => {
  try {
    // Aggregate all items from mongodb via aggregate method (status and sum filed update)
    const stats = await Task.aggregate([
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 },
        },
      },
    ]);

    // Convert array into object
    const result = {
      todo: 0,
      inprogress: 0,
      done: 0,
      total: 0,
    };

    // Loop over all stats
    stats.forEach((item) => {
      result[item._id] = item.count;
      result.total += item.count;
    });

    res.json(result);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
