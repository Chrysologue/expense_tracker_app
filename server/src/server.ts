import 'dotenv/config'
import express from 'express'
import { Request, Response } from 'express'
import { connectToDatabase } from './config/db.js'
import userRoute from './routes/userRoute.js'
import budgetRoute from './routes/budgetRoute.js'
import expenseRoute from './routes/expenseRoute.js'

const app = express()
const port = process.env.PORT || 5500

app.use(express.json())

app.use("/api/users", userRoute)
app.use("/api/budgets", budgetRoute)
app.use("/api/expenses", expenseRoute)


// Home route
app.get("/", (req: Request, res: Response) => {
    return res.status(200).json({ message: "This is Personal Expense Tracker App" })
})

connectToDatabase()
    .then(() => {
        app.listen(port, () => console.log("Listening on port", port))
    })
    .catch(err => {
        console.error(err.message)
        process.exit(1)
    })