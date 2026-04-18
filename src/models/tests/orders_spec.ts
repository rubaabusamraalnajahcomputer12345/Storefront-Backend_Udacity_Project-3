//test the orders model
import { Order, OrderStore } from '../orders';
import { User, UserStore } from '../users';
import client from '../../database';    
const store = new OrderStore();
const userStore = new UserStore();

describe("Order Model", () => {
       beforeEach(async () => {
        const conn = await client.connect();
        await conn.query('TRUNCATE TABLE orders RESTART IDENTITY CASCADE');
        await conn.query('TRUNCATE TABLE users RESTART IDENTITY CASCADE');
        conn.release();
    });

    it('should have a getActiveOrdersByUser method', () => {
        expect(store.getActiveOrdersByUser).toBeDefined();
    });
    it('should have a create method', () => {
        expect(store.create).toBeDefined();
    });
    it('should have an index method', () => {
        expect(store.index).toBeDefined();
     });
        it('should have a delete method', () => {
        expect(store.delete).toBeDefined();
        });
    it('should have an update method', () => {
        expect(store.update).toBeDefined();
     });
       it('index method should return an array of orders', async () => {
        const result = await store.index();
        expect(result).toEqual([]);
    });

    it('getActiveOrdersByUser method should return an array of active orders for a given user', async () => {
        const result = await store.getActiveOrdersByUser(1);
        expect(result).toEqual([]);
    });
    it('create method should add a new order and return the created order', async () => {
         const user: User = { firstname: 'Misk', lastname: 'Qadi', password: '12345' };
        const createdUser = await userStore.create(user);

        const order: Order = {
            userid: createdUser.id!,
            status: 'active'
        };
        const result = await store.create(order);
        expect(result.userid).toEqual(createdUser.id||0);
        expect(result.status).toEqual('active');
        expect(result.id).toEqual(1);
    
    });
       it('update method should update the status of an order and return the updated order', async () => {
        const user: User = { firstname: 'Misk', lastname: 'Qadi', password: '12345' };
        const createdUser = await userStore.create(user);
        const order: Order = { userid: createdUser.id!, status: 'active' };
        const createdOrder = await store.create(order);
        const updatedData: Order = { userid: createdUser.id!, status: 'complete' };
        const result = await store.update(String(createdOrder.id), updatedData);
        expect(result.status).toEqual('complete');
        expect(result.id).toEqual(createdOrder.id);
    });
     it('delete method should delete an order and return the deleted order', async () => {
        const user: User = { firstname: 'Misk', lastname: 'Qadi', password: '12345' };
        const createdUser = await userStore.create(user);
        const order: Order = { userid: createdUser.id!, status: 'active' };
        const createdOrder = await store.create(order);
        const result = await store.delete(String(createdOrder.id));
        expect(result.id).toEqual(createdOrder.id);
        expect(result.status).toEqual('active');
    });



});