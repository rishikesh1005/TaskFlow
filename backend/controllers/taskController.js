const Task = require('../models/Task');
const { validateTask } = require('../utils/validation');


const getTasks = async (req, res) => {
  try{
    const tasks = await Task.find({ user: req.user.id });
    res.json(tasks);
  }catch(err){
    res.status(400).json({error : err.message})
  }
};

const createTask = async (req, res) => {
    try{
      validateTask(req);
      const task = await Task.create({ ...req.body, user: req.user.id });
      res.status(201).json(task);
    }
    catch(err){
        res.status(400).json({error : err.message})
    }
};

const deleteTask = async (req, res) => {
    try{
        const taskId = req.params.id;

        const TaskIdValid = await Task.findById(taskId);

        if(!TaskIdValid){
           throw new Error("Invalid Task Id!!!")
        }

        await Task.findByIdAndDelete(req.params.id);
        res.json({ message: "Task deleted" });
    }
    catch(err){
        res.status(400).json({error : err.message})
    }
};

const updateTask = async (req, res) => {
  try {
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id }, 
      req.body,
      { new: true }
    );
    if (!task) return res.status(404).json({ error: "Task not found" });
    res.json(task);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

module.exports = { getTasks, createTask, deleteTask ,updateTask };