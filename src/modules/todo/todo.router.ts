import { Router } from "express";
import todoControllers from "./todo.controllers.js";

const todoRouter = Router();

todoRouter.post("/add", todoControllers.addnewData);
todoRouter.get("/get/:id", todoControllers.getAllData);

export default todoRouter;
