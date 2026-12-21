import { Types } from "mongoose";

export interface IBudget{
    userId: Types.ObjectId;
    month: number;
    year: number;
    amount: number
}