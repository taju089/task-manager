const Task = require("../models/Task");

// get tasks
const getTasks = async (user) => {
  if (user.role === "admin") {
    return await Task.find().populate("assignedTo", "name email");
  } else {
    return await Task.find({ assignedTo: user.id });
  }
};

// create task
const createTask = async (data) => {
  const task = new Task(data);
  return await task.save();
};

// update task
const updateTask = async (taskId, user, data) => {
  const task = await Task.findById(taskId);

  if (!task) throw new Error("Task not found");

  // USER → only status
  if (user.role === "user") {
    if (task.assignedTo.toString() !== user.id) {
      throw new Error("Not allowed");
    }

    task.status = data.status || task.status;
  }

  // ADMIN → full control
  if (user.role === "admin") {
    task.title = data.title || task.title;
    task.description = data.description || task.description;
    task.status = data.status || task.status;
  }

  return await task.save();
};

const deleteTask = async (taskId, user) => {
  if (user.role !== "admin") {
    throw new Error("Access denied");
  }

  const task = await Task.findByIdAndDelete(taskId);

  if (!task) throw new Error("Task not found");

  return task;
};
module.exports = {
  getTasks,
  createTask,
  updateTask,
  deleteTask
};