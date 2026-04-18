 //the authentication middleware
import jwt from "jsonwebtoken";
import { Request, Response } from "express";


const verifyAuthToken = (req: Request, res: Response, next: () => void) => {
    try {
        const authorizationHeader = req.headers.authorization
        if (!authorizationHeader) {
            res.status(401).json('Unauthorized: Invalid Token');
            return;
        }
        const token = authorizationHeader.split(' ')[1]
        jwt.verify(token, process.env.TOKEN_SECRET as string)
        next()
        } catch (error)
        {
         res.status(401).json('Unauthorized: Invalid Token');
      }
}
export default verifyAuthToken