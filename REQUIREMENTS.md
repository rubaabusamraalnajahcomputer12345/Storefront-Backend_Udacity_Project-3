# Requirements

## API Routes

### User endpoints


| POST | `/users` | Create a new user account : (Sign up)
   http://localhost:3000/users:
   Request body:
   {
  "firstName": "",
  "lastName": "",
  "password": ""
   }


| POST | `/users/login` | Authenticate a user and return a JWT token: (login to get the token)
   http://localhost:3000/users/login:
     Request body:
     {
    "firstName": "",
    "lastName": "",
    "password": ""
     }

| GET | `/users/list` | Get a list of all users (authenticated) :
   http://localhost:3000/users/list  (provide a bearer token )


| GET | `/users/:id` | Get a user by ID (authenticated) :
   http://localhost:3000/users/(the id of user)          (provide a bearer token )

| PUT | `/users/:id` | Update a user by ID (authenticated) :
   http://localhost:3000/users/(the id of user you want to update it)      (provide a bearer token )
   Request body:
   {
  "firstName": "new value if you want to update it",
  "lastName": "new value if you want to update it",
  "password": "new value if you want to update it"
   }

| DELETE | `/users/:id` | Delete a user by ID (authenticated) :
   http://localhost:3000/users/(the id of user you want to delete it)     (provide a bearer token )




### Product endpoints
| HTTP Verb | Route | Description |

| GET | `/products` | Get all products :
   http://localhost:3000/products

| GET | `/products/:id` | Get a product by ID :
   http://localhost:3000/products/(id of product)

| POST | `/products` | Create a product (authenticated) :
   http://localhost:3000/products
   Request body:      
                        (provide a bearer token , you can get it from login)
   {
    "name": "",
    "price": 
    }
| PUT | `/products/:id` | Update a product by ID (authenticated) :
    http://localhost:3000/products/(id of product you want to update)

     Request body:      
                        (provide a bearer token , you can get it from login)
   {
    "name": "new name if you want to update",
    "price": new price
    }
     
| DELETE | `/products/:id` | Delete a product by ID (authenticated) :
    http://localhost:3000/products/(id of product you want to delete it)      

             (provide a bearer token , you can get it from login)




### Order endpoints
| HTTP Verb | Route | Description |

| POST | `/orders` | Create a new order :

    http://localhost:3000/orders
    Request body:
     {
    "userId":(the user id should exist in the user table)
     }
| GET | `/orders/:id` | Get active orders for a user by user ID (authenticated) :
    http://localhost:3000/orders/(the id of user)      (provide your token)

| GET | `/orders` | Get all orders (authenticated) :
    http://localhost:3000/orders    (provide your token)
   
| DELETE | `/orders/:id` | Delete an order by ID (authenticated) :

     http://localhost:3000/orders/(the id of the order)     (provide your token)

| PUT | `/orders/:id` | Update an order status by ID (authenticated) :
     http://localhost:3000/orders/(the id of order)     (provide your token)
      Request body:
      {
    "status":"complete/active should be"
      }




### Order-product endpoints
| HTTP Verb | Route | Description |

| POST | `/orders_products` | Add a product to an order (authenticated) :
    http://localhost:3000/orders_products
   
      Request body:       (provide your token)
    {
     "quantity": (quantity of the product),
     "orderId": (id of the order ),
     "productId": (id of product you want to add it to the order)
    }
    
| GET | `/orders_products` | Get all order-product records (authenticated) :
     http://localhost:3000/orders_products    (provide your token)
   
| DELETE | `/orders_products` | Delete a product from an order by `orderId` and `productId` (authenticated) :
    http://localhost:3000/orders_products  
    Request Body:     (provide your token)
        {
         "orderId": ,
         "productId": 
        }

    
| PUT | `/orders_products` | Update a product quantity in an order by `orderId` and `productId` (authenticated) |:
 
    http://localhost:3000/orders_products
        Request Body:     (provide your token)
         {
            "orderId": ,
            "productId": ,
            "quantity": (new quantity for the product you order it)
         }

## Database Schema

### `users`
   - id SERIAL PRIMARY KEY,
   - firstName VARCHAR(255) NOT NULL,
   - lastName VARCHAR(255) NOT NULL,
   - password VARCHAR(255) NOT NULL

### `products`
   - id SERIAL PRIMARY KEY,
   - name VARCHAR(255) NOT NULL, 
   - price NUMERIC NOT NULL

### `orders`
   - id SERIAL PRIMARY KEY,
   - userId INTEGER NOT NULL,
   - status VARCHAR(255) NOT NULL,
   - FOREIGN KEY (userId) REFERENCES users(id)

### `orders-products`
   - id SERIAL PRIMARY KEY,
   - "orderId" INTEGER NOT NULL,
   - "productId" INTEGER NOT NULL,
   - "quantity" INTEGER NOT NULL,
   - FOREIGN KEY ("orderId") REFERENCES orders(id),
   - FOREIGN KEY ("productId") REFERENCES products(id)


