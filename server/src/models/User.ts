import { IUser } from "../types/user.js";
import { Schema, model } from "mongoose";

const userSchema = new Schema<IUser>({
    name: { type: String, required: true, minlength: 5, maxlength: 50 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    role: { type: String, enum: ['admin', 'user'], default: 'user' },
    password: { type: String, required: true, select: false }
}, {
    timestamps: true
})

export const User = model<IUser>('User', userSchema)