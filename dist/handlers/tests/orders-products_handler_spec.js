"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const supertest_1 = __importDefault(require("supertest"));
const server_1 = __importDefault(require("../../server"));
const database_1 = __importDefault(require("../../database"));
const request = (0, supertest_1.default)(server_1.default);
const getToken = async () => {
    await request.post('/users').send({
        firstName: 'Misk', lastName: 'Qadi', password: '12345'
    });
    const res = await request.post('/users/login').send({
        firstName: 'Misk', lastName: 'Qadi', password: '12345'
    });
    return res.body.token;
};
const createProduct = async (token) => {
    const res = await request.post('/products').set('Authorization', `Bearer ${token}`)
        .send({ name: 'Test Product', price: 10.99 });
    return res.body.product.id;
};
const createUser = async () => {
    const res = await request.post('/users').send({
        firstName: 'Misk', lastName: 'Qadi', password: '12345'
    });
    return res.body.user.id;
};
const createOrder = async (userId, token) => {
    const res = await request.post('/orders').set('Authorization', `Bearer ${token}`).send({ userId });
    return res.body.id;
};
const setupOrderProduct = async (token) => {
    const userId = await createUser();
    const productId = await createProduct(token);
    const orderId = await createOrder(userId, token);
    await request.post('/orders_products').set('Authorization', `Bearer ${token}`).send({ orderId, productId, quantity: 10 });
    return { orderId, productId };
};
describe('Order_Products Endpoints', () => {
    beforeEach(async () => {
        const conn = await database_1.default.connect();
        await conn.query('TRUNCATE TABLE "orders-products" RESTART IDENTITY CASCADE');
        await conn.query('TRUNCATE TABLE orders RESTART IDENTITY CASCADE');
        await conn.query('TRUNCATE TABLE products RESTART IDENTITY CASCADE');
        await conn.query('TRUNCATE TABLE users RESTART IDENTITY CASCADE');
        conn.release();
    });
    describe('GET /orders_products', () => {
        it('should return all order products with valid token', async () => {
            const token = await getToken();
            const res = await request.get('/orders_products')
                .set('Authorization', `Bearer ${token}`);
            expect(res.status).toBe(200);
            expect(res.body.order_products).toEqual(jasmine.any(Array));
            expect(res.body.message).toEqual('Order products retrieved successfully');
        });
        it('should return 401 without token', async () => {
            const res = await request.get('/orders_products');
            expect(res.status).toBe(401);
        });
    });
    describe('DELETE /orders_products', () => {
        it('should delete a product from an order with valid token', async () => {
            const token = await getToken();
            const { orderId, productId } = await setupOrderProduct(token);
            const res = await request.delete('/orders_products')
                .set('Authorization', `Bearer ${token}`).send({ orderId, productId });
            expect(res.status).toBe(200);
            expect(res.body.message).toEqual('Product deleted from order successfully');
            expect(res.body.order_product.orderId).toEqual(orderId);
            expect(res.body.order_product.productId).toEqual(productId);
        });
        it('should return 401 without token', async () => {
            const res = await request.delete('/orders_products')
                .send({ orderId: 1, productId: 1 });
            expect(res.status).toBe(401);
        });
    });
    describe('PUT /orders_products', () => {
        it('should update quantity of a product in an order with valid token', async () => {
            const token = await getToken();
            const { orderId, productId } = await setupOrderProduct(token);
            const res = await request.put('/orders_products')
                .set('Authorization', `Bearer ${token}`).send({ orderId, productId, quantity: 100 });
            expect(res.status).toBe(200);
            expect(res.body.message).toEqual('Product updated in order successfully');
            expect(res.body.order_product.quantity).toEqual(100);
            expect(res.body.order_product.orderId).toEqual(orderId);
            expect(res.body.order_product.productId).toEqual(productId);
        });
        it('should return 401 without token', async () => {
            const res = await request
                .put('/orders_products')
                .send({ orderId: 1, productId: 1, quantity: 99 });
            expect(res.status).toBe(401);
        });
    });
});
