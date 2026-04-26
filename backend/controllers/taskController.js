const taskService = require("../services/taskService");

// GET TASKS
exports.getTasks = async (req, res) => {
  try {
    const tasks = await taskService.getTasks(req.user);
    res.status(200).json({
      success: true,
      message: "Tasks fetched",
      data: tasks,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// CREATE TASK
exports.createTask = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Access denied"
      });
    }

    const task = await taskService.createTask(req.body);

    return res.status(201).json({
      success: true,
      message: "Task created successfully",
      data: task
    });

  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.message
    });
  }
};
// UPDATE TASK
exports.updateTask = async (req, res) => {
  try {
    const task = await taskService.updateTask(
      req.params.id,
      req.user,
      req.body
    );

    res.status(200).json({
      success: true,
      message: "Task updated",
      data: task
    });

  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message
    });
  }
};

exports.deleteTask = async (req, res) => {
  try {
    await taskService.deleteTask(req.params.id, req.user);

    res.status(200).json({
      success: true,
      message: "Task deleted"
    });

  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message
    });
  }
};