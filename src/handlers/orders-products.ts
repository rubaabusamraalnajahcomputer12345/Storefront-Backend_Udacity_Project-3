
 //Handles all routes related to orders-products
import express, { Request, Response } from "express";
import { Order_Product, Order_ProductStore } from "../models/orders-products";
const store = new Order_ProductStore();
import verifyAuthToken from "../middleware/verifyAuthToken";    


//Get an activespecific order by id
const addProducttoorder = async (req: Request, res: Response) => {
    try {
        const ordeproduct= await store.addProducttoorder(parseInt(req.body.quantity), parseInt(req.body.orderId), parseInt(req.body.productId));
        res.status(201).json({"order_product": ordeproduct , "message": "Product added to order successfully"});
    } catch (err) {
        res.status(404).json({"error": "Order not found"});
       }
};
//Get all records in the orders-products table
const index = async (req: Request, res: Response) => {
    try {        const orderProducts = await store.index();
        res.status(200).json({"order_products": orderProducts, "message": "Order products retrieved successfully"});
    } catch (err) {
        res.status(404).json({"error": "Could not get order products"});
    }
};

//Delete a product from an order by id of the order and the id of the product in the order
const deleteProductFromOrder = async (req: Request, res: Response) => {
    try {      
          const orderProduct = await store.delete(parseInt(req.body.orderId), parseInt(req.body.productId));
        res.status(200).json({"order_product": orderProduct, "message": "Product deleted from order successfully"});
    } catch (err) {
        res.status(404).json({"error": "Could not delete product from order"});
    }   
    };


 //Update the quantity of a product in an order by id of the order and the id of the product in the order
const updateProductInOrder = async (req: Request, res: Response) => {
    try {
        const orderId = Number(req.body.orderId);
        const productId = Number(req.body.productId);
        const quantity = Number(req.body.quantity);

        if (!orderId || !productId || !quantity) {
           return res.status(400).json({ error: "Invalid or missing fields" });
         }
        const orderProduct = await store.update(orderId, productId, quantity);
        res.status(200).json({"order_product": orderProduct, "message": "Product updated in order successfully"});
    } catch (err) {
        res.status(404).json({"error": "Could not update product in order"});
    }};   


const orderProductsRoutes = (app: express.Application) => {
  app.post('/orders_products', verifyAuthToken, addProducttoorder);
  app.get('/orders_products', verifyAuthToken, index);
  app.delete('/orders_products', verifyAuthToken, deleteProductFromOrder);
  app.put('/orders_products', verifyAuthToken, updateProductInOrder);

};




export default orderProductsRoutes