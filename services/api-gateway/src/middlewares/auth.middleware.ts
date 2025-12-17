import { Request, Response, NextFunction } from "express";

export function adminAuthMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ error: "UNAUTHORIZED" });
  }

  // JWT verification happens in tenancy service
  next();
}
