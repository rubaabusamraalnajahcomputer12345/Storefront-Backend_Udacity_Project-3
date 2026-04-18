/* Replace with your SQL commands for orders-products table */
CREATE TABLE "orders-products" (
    id SERIAL PRIMARY KEY,
    "orderId" INTEGER NOT NULL,
    "productId" INTEGER NOT NULL,
    "quantity" INTEGER NOT NULL,
    FOREIGN KEY ("orderId") REFERENCES orders(id),
    FOREIGN KEY ("productId") REFERENCES products(id)
);

