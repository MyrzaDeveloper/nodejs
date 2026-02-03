import { Router } from "express";
import todoRouter from "../modules/todo/todo.router.js";
const globalRoutes = Router();
globalRoutes.use("/todo", todoRouter);
export default globalRoutes;
//# sourceMappingURL=index.js.map