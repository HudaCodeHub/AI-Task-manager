import express from "express";
import { createTask, getTasks, updateTask, deleteTask } from "./task.controller.js";

const router= express.Router();

router.get("/", getTasks);
router.post("/", createTask);
router.put("/:id", updateTask);
router.delete("/:id", deleteTask);

export default router;