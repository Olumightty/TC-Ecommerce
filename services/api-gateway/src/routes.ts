import { Router } from "express";
import { adminRouter } from "./routing/admin.routes";
import { storefrontRouter } from "./routing/storefront.routes";
import { adminAuthMiddleware } from "./middlewares/auth.middleware";
import { tenantMiddleware } from "./middlewares/tenant.middleware";

export const routes = Router();

routes.use("/api/admin", adminAuthMiddleware, tenantMiddleware, adminRouter);
routes.use("/api/storefront", tenantMiddleware, storefrontRouter);
