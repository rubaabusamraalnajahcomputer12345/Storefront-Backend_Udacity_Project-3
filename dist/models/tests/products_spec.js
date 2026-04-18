"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
//Test The products model
const database_1 = __importDefault(require("../../database"));
const products_1 = require("../products");
const store = new products_1.ProductStore();
describe("Product Model", () => {
    beforeEach(async () => {
        const conn = await database_1.default.connect();
        await conn.query('TRUNCATE TABLE products RESTART IDENTITY CASCADE');
        conn.release();
    });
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
    //Test the index method to return an array of products
    it('index method should return an array of products', async () => {
        const result = await store.index();
        expect(result).toEqual([]);
    });
    //Test the create method to add a new product and return the created product
    it('create method should add a new product and return the created product', async () => {
        const product = {
            name: 'Test Product',
            price: 10
        };
        const result = await store.create(product);
        expect(result.name).toEqual('Test Product');
        expect(result.price).toEqual(10);
    });
    //Test the show method to return a product by id
    it('show method should return a product by id', async () => {
        const product = { name: 'Test Product', price: 10 };
        const created = await store.create(product);
        const result = await store.show(String(created.id));
        expect(result.name).toEqual('Test Product');
        expect(result.price).toEqual(10);
        expect(result.id).toEqual(created.id);
    });
    //Test the update method to update a product by id and return the updated product
    it('update method should update a product by id and return the updated product', async () => {
        const product = { name: 'Test Product', price: 10 };
        const created = await store.create(product);
        const updatedData = { name: 'Updated Product', price: 15.99 };
        const result = await store.update(String(created.id), updatedData);
        expect(result.name).toEqual('Updated Product');
        expect(result.price).toEqual(15.99);
        expect(result.id).toEqual(created.id);
    });
    //Test the delete method to delete a product by id
    it('delete method should delete a product by id', async () => {
        const product = { name: 'Test Product', price: 10 };
        const created = await store.create(product);
        const result = await store.delete(String(created.id));
        expect(result.id).toEqual(created.id);
    });
});
