import { IBudget } from "../types/budget.js";
import { Schema, model, Types } from "mongoose";

const budgetSchema = new Schema<IBudget>({
    userId: { type: Types.ObjectId, ref: 'User', required: true },
    month: { type: Number, required: true, min: 1, max: 12 },
    year: { type: Number, required: true, min: 2000, max: 9999 },
    amount: { type: Number, required: true }
}, { timestamps: true })

export const Budget = model<IBudget>('Budget', budgetSchema)