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
describe('Order Endpoints', () => {
    beforeEach(async () => {
        const conn = await database_1.default.connect();
        await conn.query('TRUNCATE TABLE orders RESTART IDENTITY CASCADE');
        await conn.query('TRUNCATE TABLE users RESTART IDENTITY CASCADE');
        conn.release();
    });
    describe('POST /orders', () => {
        it('should create an order and return 201 with valid token', async () => {
            const token = await getToken();
            const userId = await createUser();
            const res = await request.post('/orders').set('Authorization', `Bearer ${token}`).send({ userId });
            expect(res.status).toBe(201);
            expect(res.body.status).toEqual('active');
            expect(res.body.message).toEqual('Order created successfully');
        });
        it('should return 400 if userId is missing', async () => {
            const token = await getToken();
            const res = await request.post('/orders').set('Authorization', `Bearer ${token}`).send({});
            expect(res.status).toBe(400);
        });
        it('should return 401 without token', async () => {
            const res = await request.post('/orders').send({ userId: 1 });
            expect(res.status).toBe(401);
        });
    });
    describe('GET /orders/:id', () => {
        it('should return 404 if no active orders found for user', async () => {
            const token = await getToken();
            const res = await request.get('/orders/1').set('Authorization', `Bearer ${token}`);
            expect(res.status).toBe(404);
        });
        it('should return active orders for a user with valid token', async () => {
            const userId = await createUser();
            const token = await getToken();
            await createOrder(userId, token);
            const res = await request.get(`/orders/${userId}`).set('Authorization', `Bearer ${token}`);
            expect(res.status).toBe(200);
            expect(res.body.orders).toEqual(jasmine.any(Array));
            expect(res.body.message).toEqual('Orders retrieved successfully');
        });
        it('should return 401 without token', async () => {
            const res = await request.get('/orders/1');
            expect(res.status).toBe(401);
        });
    });
    describe('GET /orders', () => {
        it('should return all orders with valid token', async () => {
            const token = await getToken();
            const res = await request.get('/orders').set('Authorization', `Bearer ${token}`);
            expect(res.status).toBe(200);
            expect(res.body.orders).toEqual(jasmine.any(Array));
            expect(res.body.message).toEqual('Orders retrieved successfully');
        });
        it('should return 401 without token', async () => {
            const res = await request.get('/orders');
            expect(res.status).toBe(401);
        });
    });
    describe('DELETE /orders/:id', () => {
        it('should delete an order with valid token', async () => {
            const userId = await createUser();
            const token = await getToken();
            const orderId = await createOrder(userId, token);
            const res = await request.delete(`/orders/${orderId}`).set('Authorization', `Bearer ${token}`);
            expect(res.status).toBe(200);
            expect(res.body.message).toEqual('Order deleted successfully');
        });
        it('should return 401 without token', async () => {
            const res = await request.delete('/orders/1');
            expect(res.status).toBe(401);
        });
    });
    describe('PUT /orders/:id', () => {
        it('should return 400 if status is missing', async () => {
            const userId = await createUser();
            const token = await getToken();
            const orderId = await createOrder(userId, token);
            const res = await request.put(`/orders/${orderId}`).set('Authorization', `Bearer ${token}`)
                .send({}); // missing status
            expect(res.status).toBe(400);
        });
        it('should return 401 without token', async () => {
            const res = await request
                .put('/orders/1')
                .send({ status: 'complete' });
            expect(res.status).toBe(401);
        });
    });
});
