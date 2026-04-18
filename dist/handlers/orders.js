"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const orders_1 = require("../models/orders");
const store = new orders_1.OrderStore();
const verifyAuthToken_1 = __importDefault(require("../middleware/verifyAuthToken"));
//Get all orders with token authentication
const index = async (req, res) => {
    try {
        const orders = await store.index();
        res.status(200).json({ "orders": orders, "message": "Orders retrieved successfully" });
    }
    catch (err) {
        res.status(400).json({ "error": "Could not retrieve orders" });
    }
};
//Get an activespecific order by id
const getActiveOrdersByUser = async (req, res) => {
    try {
        if (!req.params.id) {
            return res.status(400).json("User ID is required");
        }
        const order = await store.getActiveOrdersByUser(parseInt(req.params.id));
        if (order.length === 0) {
            return res.status(404).json("No active orders found");
        }
        res.status(200).json({ "orders": order, "message": "Orders retrieved successfully" });
    }
    catch (err) {
        res.status(404).json({ "error": "Order not found" });
    }
};
//Create a new order
const create = async (req, res) => {
    try {
        const userId = req.body.userId;
        if (!userId) {
            return res.status(400).json("User ID is required");
        }
        const order = {
            userid: userId,
            status: "active"
        };
        const newOrder = await store.create(order);
        res.status(201).json({ ...newOrder, message: "Order created successfully" });
    }
    catch (err) {
        res.status(400).json({ "error": "Could not create order" });
    }
};
//Delete an order by id with token authentication and delete all the products in the order
const deleteOrder = async (req, res) => {
    try {
        const order = await store.delete(req.params.id);
        res.status(200).json({ ...order, message: "Order deleted successfully" });
    }
    catch (err) {
        res.status(400).json({ "error": "Could not delete order" });
    }
};
//Update the status of an order by id
const update = async (req, res) => {
    try {
        const status = req.body.status;
        if (!status) {
            return res.status(400).json("Status is required");
        }
        //Check if the status is valid
        if (status !== "active" && status !== "complete") {
            return res.status(400).json("Status must be either active or complete");
        }
        const order = await store.update(req.params.id, { status: status });
        res.status(200).json({ ...order, message: "Order updated successfully" });
    }
    catch (err) {
        res.status(400).json({ "error": "Could not update order" });
    }
};
const orderRoutes = (app) => {
    app.get('/orders/:id', verifyAuthToken_1.default, getActiveOrdersByUser);
    app.get('/orders', verifyAuthToken_1.default, index);
    app.post('/orders', verifyAuthToken_1.default, create);
    app.delete('/orders/:id', verifyAuthToken_1.default, deleteOrder);
    app.put('/orders/:id', verifyAuthToken_1.default, update);
};
exports.default = orderRoutes;
