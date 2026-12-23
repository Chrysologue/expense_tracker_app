import bcrypt from "bcryptjs";
import { Request, Response } from "express";
import { User } from "../models/User.js";
import { Types } from "mongoose";
import { Expense } from "../models/Expense.js";
import { Budget } from "../models/Budget.js";
import jwt from 'jsonwebtoken'

//REGISTERING USER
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
        const { password: _, role, ...createdUser } = user.toObject();

        return res.status(201).json({ message: "User successfully created", user: createdUser })

    } catch (err) {
        return res.status(500).json({ error: "Internal server error" })
    }
}

//DELETING USER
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

        if(!deletedUser){
            return res.status(404).json({error: "User not found"})
        }
        return res.status(200).json({ message: "User successfully deleted" })
    } catch (err) {
        return res.status(500).json({ error: "Internal server error" })
    }
}

//UPADTING USER
export const updateUser = async function (req: Request, res: Response) {
    try {
        const allowedFields = ["name", "password"]
        const userId = req.params.id
        const updates: Record<string, any> = {}
        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                if (field === 'password') {
                    const hashedPassword = await bcrypt.hash(req.body[field], 10)
                    updates[field] = hashedPassword
                }
                else {
                    updates[field] = req.body[field]
                }
            }
        }
        if (Object.keys(updates).length === 0) {
            return res.status(400).json({ error: "No valid fields provided for the update" })
        }
        const updatedUser = await User.findOneAndUpdate({ _id: userId }, { $set: updates }, { returnDocument: 'after', runValidators: true })

        if (!updatedUser) {
            return res.status(404).json({ error: "User not found" })
        }
        return res.status(200).json({ message: "Profile updated successfully", user: updatedUser })
    } catch (err) {
        return res.status(500).json({ error: "Internal server error" })
    }
}

//LOGIN USER
export const loginUser = async function (req: Request, res: Response) {
    try {
        const { email, password } = req.body
        if (!email || !password) {
            return res.status(400).json({ error: "All fields are required" })
        }
        const user = await User.findOne({ email }).select("+password")
        if (!user) {
            return res.status(401).json({ error: "Invalid email or password" })
        }
        const isMatching = await bcrypt.compare(password, user.password)
        if (!isMatching) {
            return res.status(401).json({ error: "Invalid password or email" })
        }
        const jwtSecret = process.env.JWT_SECRET
        if (!jwtSecret) {
            console.error("CRITICAL: JWT_SECRET is not defined in environment variables");
            return res.status(500).json({ error: "Internal server error" });
        }
        const userData = {
            id: user._id,
            role: user.role
        }
        const token = jwt.sign(userData, jwtSecret, {
            expiresIn: '1h'
        })

        return res.status(200).json({ message: "User successfully logged in", token })

    } catch (err) {
        return res.status(500).json({ error: "Internal server error" })
    }
}

//GET ALL USERS SET ADMIN LATER
export const getAllUsers = async function (req: Request, res: Response) {
    try {
        const users = await User.find()
        return res.status(200).json({ message: "Users successfully retrieved", users })
    } catch (err) {
        return res.status(500).json({ error: "Internal server error" })
    }
}

//GET USER BY ID
export const getUserById = async function (req: Request, res: Response) {
    try {
        const id = req.params.id as string
        if (!Types.ObjectId.isValid(id)) {
            return res.status(400).json({ error: "Invalid user ID" })
        }
        const user = await User.findOne({ _id: id })
        if(!user){
            return res.status(404).json({error: "User not found"})
        }
        return res.status(200).json({ message: "User successfully retrieved", user })
    }
    catch (err) {
        return res.status(500).json({ error: "Internal server error" })
    }
}
