"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
//Test The users model
const users_1 = require("../users");
const database_1 = __importDefault(require("../../database"));
const store = new users_1.UserStore();
beforeEach(async () => {
    const conn = await database_1.default.connect();
    // Truncate table and reset the auto-increment sequence
    await conn.query('TRUNCATE TABLE users RESTART IDENTITY CASCADE');
    conn.release();
});
describe("User Model", () => {
    it('should have an index method', () => {
        expect(store.index).toBeDefined();
    });
    it('should have an show method', () => {
        expect(store.show).toBeDefined();
    });
    it('should have an create method', () => {
        expect(store.create).toBeDefined();
    });
    it('should have an update method', () => {
        expect(store.update).toBeDefined();
    });
    it('should have a delete method', () => {
        expect(store.delete).toBeDefined();
    });
    it('should have an authenticate method', () => {
        expect(store.authenticate).toBeDefined();
    });
    //Test the index method to return an array of users
    it('index method should return an array of users', async () => {
        const result = await store.index();
        expect(result).toEqual([]);
    });
    //Test the create method to add a new user and return the created user
    it('create method should add a new user and return the created user', async () => {
        const user = {
            firstname: 'Misk',
            lastname: 'Qadi',
            password: '12345'
        };
        const result = await store.create(user);
        expect(result.firstname).toEqual('Misk');
        expect(result.lastname).toEqual('Qadi');
        expect(result.id).toEqual(1);
    });
    //Test the show method to return a user by id
    it('show method should return a user by id', async () => {
        const user = { firstname: 'Misk', lastname: 'Qadi', password: '12345' };
        const created = await store.create(user);
        const result = await store.show(String(created.id));
        expect(result.firstname).toEqual('Misk');
        expect(result.lastname).toEqual('Qadi');
        expect(result.id).toEqual(created.id);
    });
    //Test the authenticate method to return a user by first name, last name, and password
    it('authenticate method should return a user by first name, last name, and password', async () => {
        const user = { firstname: 'Misk', lastname: 'Qadi', password: '12345' };
        const created = await store.create(user);
        const result = await store.authenticate('Misk', 'Qadi', '12345');
        expect(result?.firstname).toEqual('Misk');
        expect(result?.lastname).toEqual('Qadi');
        expect(result?.id).toEqual(created.id);
    });
    //Test the update method to update a user by id and return the updated user
    it('update method should update a user by id and return the updated user', async () => {
        const user = { firstname: 'Misk', lastname: 'Qadi', password: '12345' };
        const created = await store.create(user);
        const updatedData = { firstname: 'Misk', lastname: 'Amjad', password: '54321' };
        const result = await store.update(String(created.id), updatedData);
        expect(result.firstname).toEqual('Misk');
        expect(result.lastname).toEqual('Amjad');
        expect(result.id).toEqual(created.id);
    });
    //Test the delete method to delete a user by id
    it('delete method should delete a user by id', async () => {
        const user = { firstname: 'Misk', lastname: 'Qadi', password: '12345' };
        const created = await store.create(user);
        const result = await store.delete(String(created.id));
        expect(result.id).toEqual(created.id);
    });
});
