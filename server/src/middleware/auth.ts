import jwt from 'jsonwebtoken'
import { Request, Response, NextFunction } from 'express'
import { CustomJwtPayload } from '../types/user.js'

export const authenticate = async function (req: Request, res: Response, next: NextFunction) {
    try {
        const authHeader = req.headers.authorization
        if (!authHeader?.startsWith('Bearer ')) {
            return res.status(401).json({ error: "Unauthorized" })
        }
        const token = authHeader.split(' ')[1]
        const jwtSecret = process.env.JWT_SECRET
        if (!jwtSecret) {
            console.error('CRITICAL: JWT_SECRET is not defined');
            return res.status(500).json({ error: "Internal server erro" })
        }
        if (!token) {
            return res.status(401).json({ error: 'Token missing' });
        }
        const decoded = jwt.verify(token, jwtSecret) as CustomJwtPayload
        req.user = decoded
        next()


    } catch (err) {
        if (err instanceof Error) {
            if (err.name === 'TokenExpiredError' || err.name === 'JsonWebTokenError') {
                return res.status(401).json({ error: "Expired or invalid token" })
            }
        }
        return res.status(500).json({ error: "Internal server error" })
    }
}