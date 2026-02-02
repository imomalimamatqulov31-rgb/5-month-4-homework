const { Router } = require("express");
const todoControllers = require("../constrollers/todo.controllers");

const todoRouter = Router();


todoRouter
  .route("/")
  .get(todoControllers.GET_TODOS)
  .post(todoControllers.CREATE_TODO);

todoRouter
  .route("/:id")
  .get(todoControllers.GET_TODO)
  .put(todoControllers.UPDATE_TODO)
  .delete(todoControllers.DELETE_TODO);

module.exports = todoRouter;
