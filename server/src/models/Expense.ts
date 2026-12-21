import { IExpense } from "../types/expense.js";
import { Schema, model, Types } from "mongoose";

const expenseSchema = new Schema<IExpense>({
    userId: { type: Types.ObjectId, ref: 'User', required: true },
    budgetId: { type: Types.ObjectId, ref: 'Budget', required: true },
    title: { type: String, required: true, minlength: 10, maxlength: 50 },
    category: { type: String, required: true },
    amount: {type: Number, min: 0, required: true},
    expenseDate: { type: Date, default: Date.now }
}, { timestamps: true })

export const Expense = model<IExpense>('Expense', expenseSchema)