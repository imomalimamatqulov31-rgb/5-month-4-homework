const { Schema, model } = require("mongoose");

const todoSchema = new Schema({
  title: {
    type: String,
    required: [true, "title is required"],
    trim: true,
    minlength: [3, "title must be at least 3 characters long"],
  },

  description: {
    type: String,
    required: [true, "description is required"],
    trim: true,
    minlength: [10, "description must be at least 10 characters long"],
  },

  completed: {
    type: Boolean,
    default: false,
  },

 
  dueDate: {
    type: Date,
    default: null,
  },


  user: {
    type: Schema.Types.ObjectId,
    ref: "users",
    required: true,
    index: true,
  },

}, {
  timestamps: true,
  versionKey: false
});

module.exports = model("todos", todoSchema);
