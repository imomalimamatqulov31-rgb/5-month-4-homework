const { globalError } = require("shokhijakhon-error-handler");
const { registerValidator, loginValidator } = require("../utils/validator/user.validator");
const userModel = require("../models/user.model");
const hashPassword = require("../lib/hash.password");
const jwtService = require("../lib/jwt.service");

module.exports = {
  async REGISTER(req, res) {
    try {
      const { firstname, lastname, email, password, name, firstName, fristname } = req.body;

      let first = firstname || firstName || fristname || name;
      first = typeof first === "string" ? first.trim() : "";
      if (!first) first = undefined;

      let last = lastname;
      last = typeof last === "string" ? last.trim() : "";
      if (!last) last = undefined;

      const newUser = {
        firstname: first,
        lastname: last,
        email,
        password,
      };

      await registerValidator.validateAsync(newUser);

      newUser.password = await hashPassword.hashPassword(newUser.password);

      const insertUser = await userModel.create(newUser);
      const accessToken = await jwtService.createToken({ user_id: insertUser._id });

      return res.status(201).json({
        message: "User registered successfully",
        status: 201,
        accessToken,
        token: accessToken,
      });
    } catch (error) {
      return globalError(error, res);
    }
  },

  async LOGIN(req, res) {
    try {
      const user = req.body || {};

      await loginValidator.validateAsync(user);

      const findUser = await userModel.findOne({ email: user.email });
      if (!findUser) {
        return res.status(404).json({ message: "user not found", status: 404 });
      }

      const checkPassword = await hashPassword.comparePassword(
        user.password,
        findUser.password
      );
      if (!checkPassword) {
        return res.status(404).json({ message: "user not found", status: 404 });
      }

      const accessToken = await jwtService.createToken({ user_id: findUser._id });

      return res.status(200).json({
        message: "user login successfully",
        status: 200,
        accessToken,
        token: accessToken,
      });
    } catch (error) {
      return globalError(error, res);
    }
  },
};
