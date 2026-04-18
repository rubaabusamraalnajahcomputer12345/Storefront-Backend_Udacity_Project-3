"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
//test orders-products model
const orders_products_1 = require("../orders-products");
const users_1 = require("../users");
const products_1 = require("../products");
const orders_1 = require("../orders");
const database_1 = __importDefault(require("../../database"));
const store = new orders_products_1.Order_ProductStore();
const userStore = new users_1.UserStore();
const productStore = new products_1.ProductStore();
const orderStore = new orders_1.OrderStore();
const setupOrderProduct = async () => {
    const user = { firstname: 'Misk', lastname: 'Qadi', password: '12345' };
    const createdUser = await userStore.create(user);
    const product = { name: 'Product 1', price: 10.99 };
    const createdProduct = await productStore.create(product);
    const order = { userid: createdUser.id, status: 'active' };
    const createdOrder = await orderStore.create(order);
    await store.addProducttoorder(10, createdOrder.id, createdProduct.id);
    return { orderId: createdOrder.id, productId: createdProduct.id };
};
describe("Order_Product Model", () => {
    beforeEach(async () => {
        const conn = await database_1.default.connect();
        await conn.query('TRUNCATE TABLE "orders-products" RESTART IDENTITY CASCADE');
        await conn.query('TRUNCATE TABLE orders RESTART IDENTITY CASCADE');
        await conn.query('TRUNCATE TABLE products RESTART IDENTITY CASCADE');
        await conn.query('TRUNCATE TABLE users RESTART IDENTITY CASCADE');
        conn.release();
    });
    it('should have an addProducttoorder method', () => {
        expect(store.addProducttoorder).toBeDefined();
    });
    it('should have a delete method', () => {
        expect(store.delete).toBeDefined();
    });
    it('should have an update method', () => {
        expect(store.update).toBeDefined();
    });
    it('should have an index method', () => {
        expect(store.index).toBeDefined();
    });
    it('addProducttoorder method should add a product to an order and return the added product', async () => {
        const user = { firstname: 'Misk', lastname: 'Qadi', password: '12345' };
        const createdUser = await userStore.create(user);
        const product = { name: 'Product 1', price: 10.99 };
        const createdProduct = await productStore.create(product);
        const order = { userid: createdUser.id, status: 'active' };
        const createdOrder = await orderStore.create(order);
        const result = await store.addProducttoorder(10, // quantity
        createdOrder.id, // orderId
        createdProduct.id // productId
        );
        expect(result.orderId).toEqual(createdOrder.id || 0);
        expect(result.productId).toEqual(createdProduct.id || 0);
        expect(result.quantity).toEqual(10);
    });
    it('index method should return an array of order products', async () => {
        const emptyResult = await store.index();
        expect(emptyResult).toEqual([]);
    });
    it('update method should update the quantity of a product in an order', async () => {
        const { orderId, productId } = await setupOrderProduct();
        const result = await store.update(orderId, productId, 90);
        expect(result.orderId).toEqual(orderId);
        expect(result.productId).toEqual(productId);
        expect(result.quantity).toEqual(90);
    });
    it('delete method should delete a product from an order and return the deleted record', async () => {
        const { orderId, productId } = await setupOrderProduct();
        const result = await store.delete(orderId, productId);
        expect(result.orderId).toEqual(orderId);
        expect(result.productId).toEqual(productId);
        const allRecords = await store.index();
        expect(allRecords.length).toEqual(0);
    });
});
