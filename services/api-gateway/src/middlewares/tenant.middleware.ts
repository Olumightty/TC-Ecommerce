import { Request, Response, NextFunction } from "express";

export function tenantMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const storeHandle =
    req.headers["x-store-handle"] ||
    req.params.storeHandle;

  if (!storeHandle) {
    return res.status(400).json({
      error: "STORE_CONTEXT_REQUIRED"
    });
  }

  req.headers["x-store-handle"] = storeHandle as string;
  next();
}
