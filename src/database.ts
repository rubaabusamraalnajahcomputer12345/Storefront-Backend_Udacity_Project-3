//Connection to the database
import { Pool } from 'pg';
import dotenv from 'dotenv';
dotenv.config();
const{ DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME } = process.env;
console.log("Environment:", process.env.ENV);
const client=new Pool({
    host: DB_HOST,
    database: process.env.ENV === 'test' ? process.env.POSTGRES_TEST_DB : DB_NAME,
    user: DB_USER,
    password: DB_PASSWORD,
});
export default client;