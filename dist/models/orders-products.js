"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Order_ProductStore = void 0;
const database_1 = __importDefault(require("../database"));
class Order_ProductStore {
    //Method to get all records in the orders-products table
    async index() {
        try {
            const conn = await database_1.default.connect();
            const sql = 'SELECT * FROM "orders-products"';
            const result = await conn.query(sql);
            conn.release();
            return result.rows;
        }
        catch (err) {
            throw new Error(`Could not get order products. Error: ${err}`);
        }
    }
    //Method to add a product to an order
    async addProducttoorder(quantity, orderId, productId) {
        try {
            const conn = await database_1.default.connect();
            const sql = `INSERT INTO "orders-products" (quantity, "orderId", "productId")VALUES ($1, $2, $3) RETURNING *`;
            const result = await conn.query(sql, [quantity, orderId, productId]);
            const orderProduct = result.rows[0];
            conn.release();
            return {
                ...orderProduct
            };
        }
        catch (err) {
            throw new Error(`Could not add product ${productId} to order ${orderId}. Error: ${err}`);
        }
    }
    //Method to delete a product from an order by id of the order and the id of the product in the order
    async delete(orderId, productId) {
        try {
            const conn = await database_1.default.connect();
            const sql = `DELETE FROM "orders-products" WHERE "orderId" = $1 AND "productId" = $2  RETURNING *`;
            const result = await conn.query(sql, [orderId, productId]);
            const orderProduct = result.rows[0];
            conn.release();
            return {
                ...orderProduct
            };
        }
        catch (err) {
            throw new Error(`Could not delete product from order. Error: ${err}`);
        }
    }
    //Method to update the quantity of a product in an order by id of the order and the id of the product in the order
    async update(orderId, productId, quantity) {
        try {
            console.log(`Updating product ${productId} in order ${orderId} with quantity ${quantity}`);
            const conn = await database_1.default.connect();
            const sql = `UPDATE "orders-products" SET quantity = $1 WHERE "orderId" = $2 AND "productId" = $3 RETURNING *`;
            console.log(`Executing SQL: ${sql} with values [${quantity}, ${orderId}, ${productId}]`);
            const result = await conn.query(sql, [quantity, orderId, productId]);
            const orderProduct = result.rows[0];
            conn.release();
            return orderProduct;
        }
        catch (err) {
            throw new Error(`Could not update product in order. Error: ${err}`);
        }
    }
}
exports.Order_ProductStore = Order_ProductStore;
