import { Router } from "express";
import { getCurrentMonthBudget } from "../controllers/budgetController.js";
import { authenticate } from "../middleware/auth.js";

const router = Router()

router.get("/current-budget", authenticate, getCurrentMonthBudget)

export default router