import { Types } from "mongoose";

export interface IExpense {
    userId: Types.ObjectId;
    budgetId: Types.ObjectId;
    title: string;
    amount: number;
    category: string;
    expenseDate: Date;
}