const { Router } = require("express");
const authRouter = require("./auth.routes");
const todoRouter = require("./todo.routes");
const authGuard = require("../guard/auth.guard");

const mainRouter = Router();

mainRouter.use("/auth", authRouter);

mainRouter.use("/todos", authGuard, todoRouter);

module.exports = mainRouter;