"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
//Test the routes for the products model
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
const createProduct = (token) => request.post('/products').set('Authorization', `Bearer ${token}`).send({ name: 'Test Product', price: 10.99 });
describe('Product Endpoints', () => {
    beforeEach(async () => {
        const conn = await database_1.default.connect();
        await conn.query('TRUNCATE TABLE products RESTART IDENTITY CASCADE');
        await conn.query('TRUNCATE TABLE users RESTART IDENTITY CASCADE');
        conn.release();
    });
    describe('GET /products', () => {
        it('should return all products with status 200', async () => {
            const res = await request.get('/products');
            expect(res.status).toBe(200);
            expect(res.body.products).toEqual(jasmine.any(Array));
        });
    });
    // ========== POST /products ==========
    describe('POST /products', () => {
        it('should create a product with valid token and return 201', async () => {
            const token = await getToken();
            const res = await createProduct(token);
            expect(res.status).toBe(201);
            expect(res.body.product.name).toEqual('Test Product');
            expect(res.body.product.price).toEqual(10.99);
        });
        it('should return 401 without token', async () => {
            const res = await request.post('/products').send({ name: 'Test Product', price: 10.99 });
            expect(res.status).toBe(401);
        });
        it('should return 400 if fields(name or price) are missing', async () => {
            const token = await getToken();
            const res = await request.post('/products').set('Authorization', `Bearer ${token}`).send({ name: 'Test Product' });
            expect(res.status).toBe(400);
        });
    });
    // ========== GET /products/:id ==========
    describe('GET /products/:id', () => {
        it('should return a product by id with status 200', async () => {
            const token = await getToken();
            const createdProduct = await createProduct(token);
            const res = await request.get(`/products/${createdProduct.body.product.id}`);
            expect(res.status).toBe(200);
            expect(res.body.product.id).toEqual(createdProduct.body.product.id);
        });
        it('should return 404 for non-existent product', async () => {
            const res = await request.get('/products/1001');
            expect(res.status).toBe(404);
        });
    });
    describe('PUT /products/:id', () => {
        it('should update a product by id with valid token', async () => {
            const token = await getToken();
            const createdProduct = await createProduct(token);
            const res = await request.put(`/products/${createdProduct.body.product.id}`).set('Authorization', `Bearer ${token}`)
                .send({ name: 'Updated Product', price: 15.99 });
            expect(res.status).toBe(200);
            expect(res.body.product.name).toEqual('Updated Product');
        });
        it('should return 401 without token', async () => {
            const res = await request.put('/products/1').send({ name: 'Updated Product', price: 15.99 });
            expect(res.status).toBe(401);
        });
        it('should return 400 if fields are missing', async () => {
            const token = await getToken();
            const createRes = await createProduct(token);
            const res = await request.put(`/products/${createRes.body.product.id}`)
                .set('Authorization', `Bearer ${token}`).send({ name: 'Updated Product' });
            expect(res.status).toBe(400);
        });
    });
    describe('DELETE /products/:id', () => {
        it('should delete a product by id with valid token', async () => {
            const token = await getToken();
            const createRes = await createProduct(token);
            const res = await request.delete(`/products/${createRes.body.product.id}`)
                .set('Authorization', `Bearer ${token}`);
            expect(res.status).toBe(201);
            expect(res.body.product.id).toEqual(createRes.body.product.id);
        });
        it('should return 401 without token', async () => {
            const res = await request.delete('/products/1');
            expect(res.status).toBe(401);
        });
    });
});
