//Handles all routes related to products
import express, { Request, Response } from "express";
import { Product, ProductStore } from "../models/products";
import jwt from "jsonwebtoken";
const store = new ProductStore();
import verifyAuthToken from "../middleware/verifyAuthToken";
//Get all products
const index = async (req: Request, res: Response) => {
    const products = await store.index();
    res.status(200).json({"products": products , "message": "Products retrieved successfully"});
};
//Get a specific product by id
const show = async (req: Request, res: Response) => {
    try {
        if (!req.params.id) {
            res.status(400);    
        }
        const product = await store.show(req.params.id);
        res.status(200).json({"product": product , "message": "Product retrieved successfully"});
    } catch (err) {
                res.status(404).json({"error": "Product not found"});
    }
};
//Create a new product with token authentication
const create = async (req: Request, res: Response) => {
    try {
        const product: Product = {
            name: req.body.name,
            price: req.body.price
        };
        if (!product.name || !product.price) {
            res.status(400);
            res.json("Product name and price are required");
            return;
        }
        const newProduct = await store.create(product);
        //return the created product with a 201 status code and success message
        res.status(201).json({
            message: "Product created successfully",
            product: newProduct
        });

    } catch (err) {
        res.status(400);
        res.json(err);
    } 
 };

//Delete a product by id with token authentication
const deleteProduct = async (req: Request, res: Response) => {
    try {
        if (!req.params.id) {
            res.status(400);
            res.json("Product id is required");
            return;
        }
        const deleted = await store.delete(req.params.id);
        //if the product is not found, return a 404 status code and error message
        if (!deleted) {
            res.status(404);
            res.json("Product not found");
            return;
        }
         res.status(201).json({
            message: "Product deleted successfully",
            product: deleted
        });

    } 
        catch (err) {
        res.status(400);
        res.json(err);
    }
};
//Update a product by id with token authentication
const update = async (req: Request, res: Response) => {
    try {
        if (!req.params.id) {
            res.status(400);
            res.json("Product id is required");
            return;
        }
        const product: Product = {
            name: req.body.name,
            price: req.body.price
        };
        if (!product.name || !product.price) {
            res.status(400);
            res.json("Product name and price are required");
            return;
        }
        const updatedProduct = await store.update(req.params.id, product);
        if (!updatedProduct) {
            res.status(404);
            res.json("Product not found");
            return;
        }
        res.status(200).json({
            message: "Product updated successfully",
            product: updatedProduct
        });
    } catch (err) {
        res.status(400);
        res.json(err);
    }
};

 const productRoutes = (app: express.Application) => {
  app.get('/products', index)
  app.get('/products/:id', show)
  app.post('/products',verifyAuthToken ,create)
   app.delete('/products/:id',verifyAuthToken,deleteProduct)
   app.put('/products/:id',verifyAuthToken,update)
}

export default productRoutes