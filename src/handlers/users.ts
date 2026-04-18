//Handles all routes related to users
import express, { Request, Response } from "express";
import { User, UserStore } from "../models/users";
import jwt from "jsonwebtoken";
const store = new UserStore();
import verifyAuthToken from "../middleware/verifyAuthToken";
//Get all users
const index = async (req: Request, res: Response) => {
    const users = await store.index();
    res.status(201).json({ msg: "Users fetched successfully",user: users });
};
//Get a specific user by id
const show = async (req: Request, res: Response) => {
   try {
    if (!req.params.id) {
      return res.status(400).json({ error: "ID is required" })
    }
    const user = await store.show(req.params.id)
        res.status(201).json({ msg: "User fetched successfully",user: user });
  } catch (err) {
    res.status(404).json({ error: "User not found" })
  }
};
//Create a new user with token authentication for Signup 
const create = async (req: Request, res: Response) => {
    try {
        const user: User = {
            firstname: req.body.firstName,
            lastname: req.body.lastName,
            password: req.body.password
        };
        // Validate input
    if (!user.firstname || !user.lastname || !user.password) {
      return res.status(400).json({ error: "firstName, lastName, and password are required" })
    }
        const newUser = await store.create(user);
        // Generate a JWT token for the newly created user
       // const token = jwt.sign({ user: newUser }, process.env.TOKEN_SECRET as string);
        // Include the token in the response with a success message
        res.status(201).json({ msg: "User created successfully",user: newUser});

    } catch (err) {
        console.error("Create error:", err)
    res.status(400).json({ error: err instanceof Error ? err.message : "Failed to create user" })
 
    } 
 };

//login route to authenticate user and generate token
const authenticate = async (req: Request, res: Response) => {
  const user: User = {
    firstname: req.body.firstName,
    lastname: req.body.lastName,
    password: req.body.password
  }
  try {
        // Validate input
    if (!user.firstname || !user.lastname || !user.password) {
      return res.status(400).json({ error: "firstname, lastname, and password are required" })
    }
      const u = await store.authenticate(user.firstname, user.lastname, user.password)
      // If authentication fails, return an error message
      if (!u) {
        return res.status(401).json({ error: "Invalid credentials" })
      }
      var token = jwt.sign({ user: u }, process.env.TOKEN_SECRET as string);
      res.json({ msg: "User authenticated successfully",token: token });
  } catch(error) {
      res.status(401)
      res.json({ error })
  }
}
//Delete a user by id with token authentication
const deleteUser = async (req: Request, res: Response) => {
try {
    if (!req.params.id) {
      return res.status(400).json({ error: "ID is required" })
    }
    const deleted = await store.delete(req.params.id);
    //if no user is deleted, send an error message
    if(!deleted) {
      return res.status(404).json({ error: `User with id ${req.params.id} not found` })
    }
     res.status(200).json({ msg: "User deleted successfully",user: deleted });
} catch (err) {
    res.status(400)
    res.json(err)
}}

//Update a user by id with token authentication
const update = async (req: Request, res: Response) => {
    try {
        const user: User = {
            firstname: req.body.firstName,
            lastname: req.body.lastName,
            password: req.body.password
        };
            // Validate input
    if (!user.firstname || !user.lastname || !user.password) {
      return res.status(400).json({ error: "firstname, lastname, and password are required" })
    }
     if (!req.params.id) {
      return res.status(400).json({ error: "ID is required" })
    }
        const updated = await store.update(req.params.id, user);
        //if no user is updated, send an error message
        if(!updated) {
          return res.status(404).json({ error: `User with id ${req.params.id} not found` })
        }
         res.status(200).json({ msg: "User updated successfully",user: updated });
    } catch (err) {
        res.status(400)
        res.json(err)
    }
}



 const userRoutes = (app: express.Application) => {
  app.get('/users/list', verifyAuthToken, index)
  app.get('/users/:id', verifyAuthToken, show)
  app.post('/users',create)
  app.delete('/users/:id', verifyAuthToken,deleteUser)
    app.put('/users/:id', verifyAuthToken,update)
  app.post('/users/login', authenticate)

}

export default userRoutes