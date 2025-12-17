import { Router } from "express";
import { proxyRequest } from "./proxy";
import { SERVICE_MAP } from "./service.map";

export const adminRouter = Router();

/**
 * Tenancy & auth
 */
adminRouter.all("/api/admin/stores/*", (req, res) =>
  proxyRequest(req, res, SERVICE_MAP.tenancy.baseUrl)
);

adminRouter.all("/api/admin/auth/*", (req, res) =>
  proxyRequest(req, res, SERVICE_MAP.tenancy.baseUrl)
);

/**
 * Catalog
 */
adminRouter.all("/api/admin/products/*", (req, res) =>
  proxyRequest(req, res, SERVICE_MAP.catalog.baseUrl)
);

/**
 * Inventory
 */
adminRouter.all("/api/admin/inventory/*", (req, res) =>
  proxyRequest(req, res, SERVICE_MAP.inventory.baseUrl)
);

/**
 * Orders
 */
adminRouter.all("/api/admin/orders/*", (req, res) =>
  proxyRequest(req, res, SERVICE_MAP.orders.baseUrl)
);

/**
 * Themes
 */
adminRouter.all("/api/admin/themes/*", (req, res) =>
  proxyRequest(req, res, SERVICE_MAP.themes.baseUrl)
);
