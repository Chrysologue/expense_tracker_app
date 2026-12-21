import mongoose from "mongoose";

export async function connectToDatabase() {
    const url = process.env.DATABASE_URL
    if (!url) {
        throw new Error("DATABASE_URL is not defined in environment variables")
    }
    await mongoose.connect(url)
    console.log("Succesfully connected to database")
}