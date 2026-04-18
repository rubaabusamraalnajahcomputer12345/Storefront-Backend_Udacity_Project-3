"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const supertest_1 = __importDefault(require("supertest"));
const server_1 = __importDefault(require("../../server"));
const database_1 = __importDefault(require("../../database"));
const request = (0, supertest_1.default)(server_1.default);
const createUser = () => request.post('/users').send({ firstName: 'Misk', lastName: 'Qadi', password: '12345' });
const loginUser = async () => {
    const res = await request.post('/users/login').send({ firstName: 'Misk',
        lastName: 'Qadi', password: '12345'
    });
    return res.body.token;
};
describe('User Endpoints', () => {
    beforeEach(async () => {
        const conn = await database_1.default.connect();
        await conn.query('TRUNCATE TABLE users RESTART IDENTITY CASCADE');
        conn.release();
    });
    describe('POST /users', () => {
        it('should create a new user and return 201 as status code', async () => {
            const res = await createUser();
            expect(res.status).toBe(201);
            expect(res.body.user.firstname).toEqual('Misk');
            expect(res.body.user.lastname).toEqual('Qadi');
        });
        it('should return 400 if fields first name or last name or password are missing', async () => {
            const res = await request.post('/users').send({ firstName: 'Misk' });
            expect(res.status).toBe(400);
            expect(res.body.error).toBeDefined();
        });
    });
    describe('POST /users/login', () => {
        it('should authenticate user and return a token', async () => {
            await createUser();
            const res = await request.post('/users/login').send({
                firstName: 'Misk', lastName: 'Qadi', password: '12345'
            });
            expect(res.status).toBe(200);
            expect(res.body.token).toBeDefined();
        });
        it('should return 401 for wrong password', async () => {
            await createUser();
            const res = await request.post('/users/login').send({
                firstName: 'Misk', lastName: 'Qadi', password: 'wrongpassword'
            });
            expect(res.status).toBe(401);
        });
        it('should return 400 if fields firstName or lastName or password are missing', async () => {
            const res = await request.post('/users/login').send({ firstName: 'Misk' });
            expect(res.status).toBe(400);
        });
    });
    describe('GET /users/list', () => {
        it('should return list of users with valid token', async () => {
            await createUser();
            const token = await loginUser();
            const res = await request.get('/users/list').set('Authorization', `Bearer ${token}`);
            expect(res.status).toBe(201);
            expect(res.body.user).toEqual(jasmine.any(Array));
        });
        it('should return 401 without token', async () => {
            const res = await request.get('/users/list');
            expect(res.status).toBe(401);
        });
    });
    describe('GET /users/:id :Getting the information of a specific user', () => {
        it('should return a user by id with valid token', async () => {
            const createRes = await createUser();
            const token = await loginUser();
            const res = await request.get(`/users/${createRes.body.user.id}`).set('Authorization', `Bearer ${token}`);
            expect(res.status).toBe(201);
            expect(res.body.user.id).toEqual(createRes.body.user.id);
        });
        it('should return 401 without token', async () => {
            const res = await request.get('/users/1');
            expect(res.status).toBe(401);
        });
    });
    describe('PUT /users/:id :Updating a specific user', () => {
        it('should update a user by id with valid token', async () => {
            const createResult = await createUser();
            const token = await loginUser();
            const res = await request.put(`/users/${createResult.body.user.id}`).set('Authorization', `Bearer ${token}`)
                .send({ firstName: 'Misk', lastName: 'Amjad', password: '54321'
            });
            expect(res.status).toBe(200);
            expect(res.body.user.id).toEqual(createResult.body.user.id);
            expect(res.body.user.firstname).toEqual('Misk');
            expect(res.body.user.lastname).toEqual('Amjad');
        });
        it('should return 401 without token', async () => {
            const res = await request.put('/users/1').send({ firstName: 'Misk', lastName: 'Amjad', password: '54321' });
            expect(res.status).toBe(401);
        });
    });
    describe('DELETE /users/:id:Deleting a specific user by ID', () => {
        it('should delete a user by id with valid token', async () => {
            const createdUser = await createUser();
            const token = await loginUser();
            const res = await request.delete(`/users/${createdUser.body.user.id}`)
                .set('Authorization', `Bearer ${token}`);
            expect(res.status).toBe(200);
            expect(res.body.user.id).toEqual(createdUser.body.user.id);
        });
        it('should return 401 without token', async () => {
            const res = await request.delete('/users/1');
            expect(res.status).toBe(401);
        });
    });
});
