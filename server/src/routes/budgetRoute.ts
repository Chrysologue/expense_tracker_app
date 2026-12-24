import { Router } from "express";
import { getCurrentMonthBudget, createCurrentMonthBudget, updateCurrentMonthBudget, deleteCurrentMonthBudget, getAllUserBudgets } from "../controllers/budgetController.js";
import { authenticate } from "../middleware/auth.js";

const router = Router()

router.get("/current-budget", authenticate, getCurrentMonthBudget)
router.get("/", authenticate, getAllUserBudgets)
router.post("/", authenticate, createCurrentMonthBudget)
router.put("/:budgetId", authenticate, updateCurrentMonthBudget)
router.delete("/:budgetId", authenticate, deleteCurrentMonthBudget)

export default router