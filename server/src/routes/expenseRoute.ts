import { Router } from "express";
import { authenticate } from "../middleware/auth.js";
import { createExpense, updateExpense, deleteExpense } from "../controllers/expenseController.js";

const router = Router()

router.post("/", authenticate, createExpense)
router.put("/:id", authenticate, updateExpense)
router.delete("/:id", authenticate, deleteExpense)

export default router