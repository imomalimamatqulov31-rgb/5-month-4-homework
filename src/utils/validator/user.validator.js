const Joi = require("joi");



const registerValidator = Joi.object({
  firstname: Joi.string().min(4).allow(""),
  lastname: Joi.string().allow(""),
  email: Joi.string().email().required(),
  password: Joi.string().min(8).required(),
});

const loginValidator = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

module.exports = { registerValidator, loginValidator };
