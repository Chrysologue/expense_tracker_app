import { Request, Response, NextFunction } from "express";

export function checkRole(roles: string[]) {
  return function (req: Request, res: Response, next: NextFunction) {
    // 1. Guard clause: exit immediately if unauthenticated
    if (!req.user || !req.user.role) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    // 2. Check role permission
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ error: "Forbidden" });
    }

    // 3. Proceed to the route handler
    return next();
  };
}
