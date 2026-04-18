"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderStore = void 0;
const database_1 = __importDefault(require("../database"));
class OrderStore {
    //First method to get all orders with token authentication
    async index() {
        try {
            const conn = await database_1.default.connect();
            const sql = "SELECT * FROM orders";
            const result = await conn.query(sql);
            conn.release();
            return result.rows;
        }
        catch (err) {
            throw new Error(`Could not get orders. Error: ${err}`);
        }
    }
    //Second method to get the orders of a specific user and their status is active
    async getActiveOrdersByUser(userId) {
        try {
            const conn = await database_1.default.connect();
            const sql = "SELECT * FROM orders WHERE userid = $1 AND status = 'active'";
            const result = await conn.query(sql, [userId]);
            conn.release();
            return result.rows;
        }
        catch (err) {
            throw new Error(`Could not get active orders for user ${userId}. Error: ${err}`);
        }
    }
    //Third method to create a new order with token authentication
    async create(o) {
        try {
            const conn = await database_1.default.connect();
            const sql = "INSERT INTO orders (userid, status) VALUES ($1, $2) RETURNING *";
            const result = await conn.query(sql, [o.userid, o.status]);
            conn.release();
            return result.rows[0];
        }
        catch (err) {
            throw new Error(`Could not create order for user ${o.userid}. Error: ${err}`);
        }
    }
    //Fourth method to delete an order by id with token authentication and delete all the products in the order
    async delete(id) {
        try {
            const conn = await database_1.default.connect();
            const deleteProductsSql = "DELETE FROM \"orders-products\" WHERE \"orderId\" = $1";
            await conn.query(deleteProductsSql, [id]);
            const sql = "DELETE FROM orders WHERE id = $1 RETURNING *";
            const result = await conn.query(sql, [id]);
            conn.release();
            return result.rows[0];
        }
        catch (err) {
            throw new Error(`Could not delete order ${id}. Error: ${err}`);
        }
    }
    //Fifth method to update the status of an order by id with token authentication
    async update(id, o) {
        try {
            const conn = await database_1.default.connect();
            const sql = "UPDATE orders SET status = $1 WHERE id = $2 RETURNING *";
            const result = await conn.query(sql, [o.status, id]);
            conn.release();
            return result.rows[0];
        }
        catch (err) {
            throw new Error(`Could not update order ${id}. Error: ${err}`);
        }
    }
}
exports.OrderStore = OrderStore;
