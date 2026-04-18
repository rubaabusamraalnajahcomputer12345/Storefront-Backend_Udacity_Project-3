import client from "../database";
export type Order_Product = {
    id?: number;
    orderId: number;
    productId: number;
    quantity: number;
}
export class Order_ProductStore {
    //Method to get all records in the orders-products table
    async index(): Promise<Order_Product[]> {
    try {
        const conn = await client.connect();
        const sql = 'SELECT * FROM "orders-products"';
        const result = await conn.query(sql);
        conn.release();
        return result.rows;
    } catch (err) {
        throw new Error(`Could not get order products. Error: ${err}`);
    }}
 //Method to add a product to an order
    async addProducttoorder(quantity: number, orderId: number, productId: number): Promise<Order_Product> {
        try {
            const conn = await client.connect();
      const sql =`INSERT INTO "orders-products" (quantity, "orderId", "productId")VALUES ($1, $2, $3) RETURNING *`;   
               const result = await conn.query(sql, [quantity, orderId, productId]);
            const orderProduct = result.rows[0];
            conn.release();
            return {
  ...orderProduct};
        }catch(err){
            throw new Error(`Could not add product ${productId} to order ${orderId}. Error: ${err}`);
        }
    }
    //Method to delete a product from an order by id of the order and the id of the product in the order
    async delete(orderId: number, productId: number): Promise<Order_Product> {
        try {
            const conn = await client.connect();
            const sql = `DELETE FROM "orders-products" WHERE "orderId" = $1 AND "productId" = $2  RETURNING *`;
            const result = await conn.query(sql, [orderId, productId]);
            const orderProduct = result.rows[0];
            conn.release();
            return {
                ...orderProduct
            };
        } catch (err) {
            throw new Error(`Could not delete product from order. Error: ${err}`);
        }
    }
    //Method to update the quantity of a product in an order by id of the order and the id of the product in the order
    async update(orderId: number, productId: number, quantity: number): Promise<Order_Product> {
        try {
            console.log(`Updating product ${productId} in order ${orderId} with quantity ${quantity}`);
            const conn = await client.connect();
            const sql = `UPDATE "orders-products" SET quantity = $1 WHERE "orderId" = $2 AND "productId" = $3 RETURNING *`;
            console.log(`Executing SQL: ${sql} with values [${quantity}, ${orderId}, ${productId}]`);
            const result = await conn.query(sql, [quantity, orderId, productId]);
            const orderProduct = result.rows[0];
            conn.release();
            return orderProduct

        } catch (err) {
            throw new Error(`Could not update product in order. Error: ${err}`);
        }}

}