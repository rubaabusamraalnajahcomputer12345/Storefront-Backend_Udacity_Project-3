
 //Handles all routes related to orders
import express, { Request, Response } from "express";
import { Order, OrderStore } from "../models/orders";
const store = new OrderStore();
import verifyAuthToken from "../middleware/verifyAuthToken";
//Get all orders with token authentication
const index = async (req: Request, res: Response) => {
    try {
        const orders = await store.index();
        res.status(200).json({"orders": orders, "message": "Orders retrieved successfully"});
    } catch (err) {
        res.status(400).json({"error": "Could not retrieve orders"});
    }
};

//Get an activespecific order by id
const getActiveOrdersByUser = async (req: Request, res: Response) => {
    try {
        if (!req.params.id) {
    return res.status(400).json("User ID is required");
        }
        const order = await store.getActiveOrdersByUser(parseInt(req.params.id));
       if (order.length === 0) {
       return res.status(404).json("No active orders found");
           }
       res.status(200).json({"orders": order , "message": "Orders retrieved successfully"});  
      } 
       catch (err) {
        res.status(404).json({"error": "Order not found"});
       }
};

//Create a new order
const create = async (req: Request, res: Response) => {
    try {
        const userId = req.body.userId;
        if (!userId) {
            return res.status(400).json("User ID is required");
        }
        const order: Order = {
            userid: userId,
            status: "active"
        };
        const newOrder = await store.create(order);
        res.status(201).json({...newOrder, message: "Order created successfully"});

    } catch (err) {
        res.status(400).json({"error": "Could not create order"});
    }
};
//Delete an order by id with token authentication and delete all the products in the order
const deleteOrder = async (req: Request, res: Response) => {
    try {
        const order = await store.delete(req.params.id);
        res.status(200).json({...order, message: "Order deleted successfully"});
    } catch (err) {
        res.status(400).json({"error": "Could not delete order"});
    }
}
//Update the status of an order by id
const update = async (req: Request, res: Response) => {
    try {        
        const status = req.body.status;
        if (!status) {
            return res.status(400).json("Status is required");
                     }
      //Check if the status is valid
        if (status !== "active" && status !== "complete") {
            return res.status(400).json("Status must be either active or complete");
        }
        const order = await store.update(req.params.id, {status: status} as Order);
        res.status(200).json({...order, message: "Order updated successfully"});
           } catch (err) {    
        res.status(400).json({"error": "Could not update order"});
    }}



 const orderRoutes = (app: express.Application) => {
  app.get('/orders/:id', verifyAuthToken, getActiveOrdersByUser);
  app.get('/orders', verifyAuthToken, index);
  app.post('/orders', verifyAuthToken, create);
  app.delete('/orders/:id', verifyAuthToken, deleteOrder);
  app.put('/orders/:id', verifyAuthToken, update);
  

}

export default orderRoutes