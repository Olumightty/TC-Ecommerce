import { Router } from "express";
import { proxyRequest } from "./proxy";
import { SERVICE_MAP } from "./service.map";

export const storefrontRouter = Router();

/**
 * Public catalog
 */
storefrontRouter.all(
  "/api/storefront/:storeHandle/products*",
  (req, res) =>
    proxyRequest(req, res, SERVICE_MAP.catalog.baseUrl)
);

/**
 * Cart & checkout
 */
storefrontRouter.all(
  "/api/storefront/:storeHandle/carts*",
  (req, res) =>
    proxyRequest(req, res, SERVICE_MAP.orders.baseUrl)
);

storefrontRouter.all(
  "/api/storefront/:storeHandle/checkouts*",
  (req, res) =>
    proxyRequest(req, res, SERVICE_MAP.orders.baseUrl)
);

/**
 * Payments confirmation
 */
storefrontRouter.all(
  "/api/storefront/:storeHandle/payments*",
  (req, res) =>
    proxyRequest(req, res, SERVICE_MAP.payments.baseUrl)
);
