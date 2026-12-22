import { Router } from "express";
import { createUser, updateUser, deleteUser, loginUser, getAllUsers, getUserById } from "../controllers/userControler.js";
import { authenticate } from "../middleware/auth.js";
import { checkRole } from "../middleware/rote.js";

const router = Router()

router.get("/",authenticate, getAllUsers) // set to admin only later
router.get("/:id",authenticate, checkRole(['user', 'admin']), getUserById)
router.post("/register", createUser)
router.post("/login", loginUser)
router.put("/:id", authenticate, updateUser)
router.delete("/:id", authenticate, deleteUser)

export default router