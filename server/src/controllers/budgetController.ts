import { Budget } from "../models/Budget.js";
import { Expense } from "../models/Expense.js";
import { Request, Response } from "express";

/********************************* 
 * Retrieve current date balance
 * to check if it is already created
 ***********************************/
export const getCurrentMonthBudget = async function (req: Request, res: Response) {
    try {
        const now = new Date()
        const currentYear = now.getFullYear()
        const currentMonth = now.getMonth() + 1
        const currentBudget = await Budget.findOne({ year: currentYear, month: currentMonth })
        return res.status(200).json({ budget: currentBudget })
    } catch (err) {
        return res.status(500).json({ error: "Internal server error" })
    }
}

/**************************************
 * Create current budget
 *************************************/
export const createCurrentMonthBudget = async function (req: Request, res: Response) {
    try {
        const userId = req.user?.id as string
        const { month, year, amount } = req.body
        if (!amount || !year || !month) {
            return res.status(400).json({ error: "All fields are required" })
        }
        if (isNaN(month) || isNaN(year) || isNaN(amount)) {
            return res.status(400).json({ error: "Invalid Number" })
        }

        const isBudgetExisting = await Budget.findOne({month, year, userId})
        if(isBudgetExisting){
            return res.status(409).json({error: "Budget already exists for this month and year"})
        }

        const createdBudget = await Budget.create({ userId, month, year, amount })
        return res.status(201).json({ message: "Budget successfully created", Budget: createdBudget })
    }
    catch (err) {
        return res.status(500).json({ error: "Internal server error" })
    }
}

/*****************************************
 * Updating buget, Only amount is allowed
 * to be updated, once created
 ******************************************/
export const updateCurrentMonthBudget = async function (req: Request, res: Response) {
    try {
        const userId = req.user?.id as string
        const budgetId = req.params.budgetId as string
        const { amount } = req.body
        if (amount === undefined || amount === null) {
            return res.status(400).json({ error: "No amount is provided" })
        }
        const updatedBudget = await Budget.findOneAndUpdate({ userId, _id: budgetId }, { $set: { amount: amount } }, { returnDocument: 'after', runValidators: true })
        if (!updatedBudget) {
            return res.status(404).json({ error: "Budget not found" })
        }
        return res.status(200).json({ message: "Budget updated successfully", budget: updatedBudget })
    } catch (err) {
        return res.status(500).json({ error: "Internal server error" })
    }
}

/*********************************
 * Deleting budget
 * including all related expenses
 *********************************/
export const deleteCurrentMonthBudget = async function (req: Request, res: Response) {
    try {
        const userId = req.user?.id as string
        const budgetId = req.params.budgetId as string

        const deletedBudget = await Budget.findOneAndDelete({ userId, _id: budgetId })
        if (!deletedBudget) {
            return res.status(404).json({ error: "Budget not found" })
        }
        await Expense.deleteMany({ budgetId })
        return res.status(200).json({ message: "Budget deleted successfully" })
    }
    catch (err) {
        return res.status(500).json({ error: "Internal server error" })
    }
}

/**************************
 * Get all user budgets
 **************************/

export const getAllUserBudgets = async function(req: Request, res: Response){
    try{
        const userId = req.user?.id as string
        const allBudgets = await Budget.find({userId})
        return res.status(200).json({message: "Budget successfully retrieved", budgets: allBudgets})
    }
    catch (err) {
        return res.status(500).json({ error: "Internal server error" })
    }
}