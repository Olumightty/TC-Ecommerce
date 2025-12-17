export const SERVICE_MAP = {
    tenancy: {
      baseUrl: process.env.TENANCY_SERVICE_URL || "http://tenancy-service:3000",
    },
    catalog: {
      baseUrl: process.env.CATALOG_SERVICE_URL || "http://catalog-service:3001",
    },
    inventory: {
      baseUrl: process.env.INVENTORY_SERVICE_URL || "http://inventory-service:3002",
    },
    orders: {
      baseUrl: process.env.ORDER_SERVICE_URL || "http://order-service:3003",
    },
    payments: {
      baseUrl: process.env.PAYMENTS_SERVICE_URL || "http://payments-service:3004",
    },
    themes: {
      baseUrl: process.env.THEME_SERVICE_URL || "http://theme-service:3005",
    }
  } as const;
  