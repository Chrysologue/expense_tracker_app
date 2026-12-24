import { Budget } from "../models/Budget.js";
import { Expense } from "../models/Expense.js";
import { Request, Response } from "express";

export const createExpense = async function (req: Request, res: Response) {
    try {
        const userId = req.user?.id as string
        const { title, category, amount, expenseDate } = req.body

        if (!title || !category) {
            return res.status(400).json({ error: "All fields are required" })
        }
        if (typeof amount !== "number" || Number.isNaN(amount) || amount <= 0) {
            return res.status(400).json({ error: "Invalid amount" })
        }

        // Check if current month budget is set
        const now = new Date()
        const currentMonth = now.getMonth() + 1
        const currentYear = now.getFullYear()
        const currentBudget = await Budget.findOne({ month: currentMonth, year: currentYear, userId })

        if (!currentBudget) {
            return res.status(404).json({ error: "Current month budget is not set" })
        }

        const expense = await Expense.create({
            userId,
            budgetId: currentBudget._id,
            title,
            category,
            amount,
            expenseDate: expenseDate || now
        })

        return res.status(201).json({ message: "Expense created successfully", expense })
    } catch (err) {
        console.error(err)
        return res.status(500).json({ error: "Internal server error" })
    }
}

export const updateExpense = async function (req: Request, res: Response) {
    try {
        const allowedFields = ['title', 'category', 'amount', 'expenseDate']
        const userId = req.user?.id as string
        const expenseId = req.params.id as string
        const updates: Record<string, any> = {}
        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field]
            }
        }
        const updatedExpense = await Expense.findOneAndUpdate({ userId, _id: expenseId },
            {
                $set: updates
            },
            { returnDocument: 'after', runValidators: true }
        )

        if (!updatedExpense) {
            return res.status(404).json({ error: "Expense not found" })
        }
        return res.status(200).json({ message: "Expense updated successfully", expense: updatedExpense })
    } catch (err) {
        console.error(err)
        return res.status(500).json({ error: "Internal server error" })
    }
}

export const deleteExpense = async function (req: Request, res: Response) {
    try {
        const userId = req.user?.id as string
        const expenseId = req.params.id as string
        const deletedExpense = await Expense.findOneAndDelete({ userId, _id: expenseId })
        if (!deletedExpense) {
            return res.status(404).json({ error: "Expense not found" })
        }
        return res.status(200).json({ message: "Expense deleted successfully", expense: deletedExpense })
    } catch (err) {
        console.error(err)
        return res.status(500).json({ error: "Internal server error" })
    }
}