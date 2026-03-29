const express = require("express");
const router = express.Router();

const {
  createTask,
  getTasks,
  updateTaskStatus,
  getActivities,
  getTaskStats,
} = require("../controller/task.controller");

// Task Routes
router.post("/tasks", createTask);
router.get("/tasks", getTasks);
router.patch("/tasks/:id/status", updateTaskStatus);
router.get("/tasks/stats", getTaskStats);

// Activity Feed Routes
router.get("/tasks/activity", getActivities);

module.exports = router;
