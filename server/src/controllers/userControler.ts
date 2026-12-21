import bcrypt from "bcryptjs";
import { Request, Response } from "express";
import { User } from "../models/User.js";
import { Types } from "mongoose";
import { Expense } from "../models/Expense.js";
import { Budget } from "../models/Budget.js";

export const createUser = async function (req: Request, res: Response) {
    try {
        const { name, email, password } = req.body
        if (!name || !email || !password) {
            return res.status(400).json({ error: "All fields are required" })
        }
        const isExisting = await User.findOne({ email })
        if (isExisting) {
            return res.status(409).json({ error: "Email already exists" })
        }
        const hashedPassword = await bcrypt.hash(password, 10)
        const user = await User.create({
            name,
            email,
            password: hashedPassword
        })
        const { password: _, ...createdUser } = user.toObject();

        return res.status(201).json({ message: "User successfully created", user: createdUser })

    } catch (err) {
        return res.status(500).json({ error: "Internal server error" })
    }
}

export const deleteUser = async function (req: Request, res: Response) {
    try {
        const userId = req.params.id as string
        if (!Types.ObjectId.isValid(userId)) {
            return res.status(400).json({ error: "Invalid user ID" })
        }
        const deletedUser = await User.deleteOne({ _id: userId })
        if (deletedUser.deletedCount === 0) {
            return res.status(404).json({ error: "User not found" })
        }
        await Promise.all([
            Budget.deleteMany({ userId }),
            Expense.deleteMany({ userId }),
        ]);
        return res.status(200).json({ message: "User successfully deleted" })
    } catch (err) {
        return res.status(500).json({ error: "Internal server error" })
    }
}