import client from "../database";
export type Product = {
  id?: number;
  name: string;
  price: number;
};
export class ProductStore {
    //First method to get all products
  async index(): Promise<Product[]> {
    try {      
      const conn = await client.connect();
      const sql = "SELECT * FROM products";
      const result = await conn.query(sql);
      conn.release();
      return result.rows;
    } catch (err) {
      throw new Error(`Could not get products. Error: ${err}`);
    }
    };
    //Second method to show a specific product by id
    async show(id: string): Promise<Product> {
    try {
    const sql = 'SELECT * FROM products WHERE id=$1'
    // @ts-ignore
    const conn = await client.connect()
    const result = await conn.query(sql, [id])
    conn.release()
    if (result.rows.length === 0) {
        throw new Error(`Product with id ${id} not found`)
    }
    return this.formatProduct(result.rows[0]);
    } catch (err) {
        throw new Error(`Could not find product ${id}. Error: ${err}`)
    }
  };
    //Third method to create a new product with token authentication
    async create(p: Product): Promise<Product> {
    try { 
        const sql = 'INSERT INTO products (name, price) VALUES($1, $2) RETURNING *'
    // @ts-ignore
    const conn = await client.connect()

    const result = await conn
        .query(sql, [p.name, p.price])

    const product = result.rows[0]

    conn.release()

    return this.formatProduct(result.rows[0]);
      } catch (err) {
        throw new Error(`Could not add new product ${p.name}. Error: ${err}`)
      }}
    //Fourth method to delete a product by id with token authentication
    async delete(id: string): Promise<Product> {
    try {   
    const sql = 'DELETE FROM products WHERE id=($1) RETURNING *'
    // @ts-ignore
    const conn = await client.connect()
    const result = await conn.query(sql, [id])
    const product = result.rows[0]
    conn.release()
    return product
     }
    catch (err) {
        throw new Error(`Could not delete product ${id}. Error: ${err}`)
    } 

     }  
    
     //Fifth method to update a product by id with token authentication
     async update(id: string, p: Product): Promise<Product> {
    try {   
    const sql = 'UPDATE products SET name=$1, price=$2 WHERE id=($3) RETURNING *' 
    // @ts-ignore
    const conn = await client.connect()
    const result = await conn.query(sql, [p.name, p.price, id])
    const product = result.rows[0]
    conn.release()
    return this.formatProduct(result.rows[0]);
     }  
    catch (err) {
        throw new Error(`Could not update product ${id}. Error: ${err}`)
    }

  }
  private formatProduct(row: any): Product {
  return {
    ...row,
    price: Number(row.price)
  };
}
  

}