const { Schema, model } = require("mongoose");

const userSchema = new Schema({
  firstname: {
    type: String,
    required: [false, "firstname is required"],
    minlength: [2, "firstname must be at least 4 characters long"],
    trim: true,
  },
  lastname: {
    type: String,
    required: [false, "lastname is required"],
    trim: true,
  },
  email: {
    type: String,
    required: [true, "email is required"],
    trim: true,
   

  },
  password: {
    type: String,
    required: [true, "password is required"],
    minlength: [8, "password must be at least 8 characters long"],
    trim: true,
  },
},{
  timestamps: true,
  versionKey: false

});

module.exports = model("users", userSchema);
