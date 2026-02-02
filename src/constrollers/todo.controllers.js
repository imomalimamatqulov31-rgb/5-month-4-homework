const { globalError } = require("shokhijakhon-error-handler");
const todoModel = require("../models/todo.model");
const { isValidObjectId } = require("mongoose");

module.exports = {
  
  async CREATE_TODO(req, res) {
    try {
      const newTodo = req.body;

      
      newTodo.user = req.user._id;
      const insertedTodo = await todoModel.create(newTodo);

      return res.status(201).json({
        message: "Todo created successfully",
        status: 201,
        id: insertedTodo._id,
      });
    } catch (err) {
      return globalError(err, res);
    }
  },

  async GET_TODOS(req, res) {
    try {
      const todos = await todoModel.find({ user: req.user._id }).sort({ createdAt: -1 });
      return res.status(200).json(todos);
    } catch (err) {
      return globalError(err, res);
    }
  },

  async GET_TODO(req, res) {
    try {
      const { id } = req.params;

      if (!isValidObjectId(id)) {
        throw new Error("Invalid todo id", 400);
      }

      const findTodo = await todoModel.findOne({ _id: id, user: req.user._id });
      if (!findTodo) {
        throw new Error("Todo not found", 404);
      }

      return res.status(200).json(findTodo);
    } catch (err) {
      return globalError(err, res);
    }
  },


  async UPDATE_TODO(req, res) {
    try {
      const updateData = req.body;
      const { id } = req.params;

      if (!isValidObjectId(id)) {
        throw new Error("Invalid todo id", 400);
      }

      const findTodo = await todoModel.findOne({ _id: id, user: req.user._id });
      if (!findTodo) {
        throw new Error("Todo not found", 404);
      }

      const updatedTodo = await todoModel.findOneAndUpdate(
        { _id: id, user: req.user._id },
        updateData,
        { new: true }
      );

      return res.status(200).json(updatedTodo);
    } catch (err) {
      return globalError(err, res);
    }
  },


  async DELETE_TODO(req, res) {
    try {
      const { id } = req.params;

      if (!isValidObjectId(id)) {
        throw new Error("Invalid todo id", 400);
      }

      const findTodo = await todoModel.findOne({ _id: id, user: req.user._id });
      if (!findTodo) {
        throw new Error("Todo not found", 404);
      }

      const deletedTodo = await todoModel.findOneAndDelete({ _id: id, user: req.user._id });

      return res.status(200).json(deletedTodo);
    } catch (err) {
      return globalError(err, res);
    }
  },
};
