import express from "express";
import { createTodoController } from "../controller/createTodoController.js";
import { getTodoController, getTodoControllerById } from "../controller/getTodoController.js";
import { updateTodoController } from "../controller/updateTodoController.js";
import { deleteTodoController } from "../controller/deleteTodoController.js";

const router = express.Router();

router.post ("/employees",createTodoController);
router.get ("/employees",getTodoController);
router.get ("/employees/:id",getTodoControllerById);
router.put ("/employees/:id",updateTodoController);
router.delete ("/employees/:id",deleteTodoController);

export default router;