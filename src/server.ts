import express, { Request, Response } from 'express'
import bodyParser from 'body-parser'
//import routes
import productRoutes from './handlers/products' 
import userRoutes from './handlers/users'
import orderRoutes from './handlers/orders'
import orderProductsRoutes from './handlers/orders-products'
const app: express.Application = express()
const address: string = "0.0.0.0:3000"
app.use(bodyParser.json())
//connect to database
import client from './database' 
import e from 'express'
client.connect()
  .then(() => {
    console.log("✅ Database connected successfully!");
  })
  .catch((err) => {
    console.error("❌ Database connection error:", err);
  });

app.get('/', function (req: Request, res: Response) {
    res.send('Hello World!')
})
productRoutes(app)
userRoutes(app)
orderRoutes(app)
orderProductsRoutes(app)

app.listen(3000, function () {
    console.log(`starting app on: ${address}`)
})
export default app