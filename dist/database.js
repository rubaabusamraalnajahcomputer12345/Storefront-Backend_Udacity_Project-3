"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
//Connection to the database
const pg_1 = require("pg");
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const { DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME } = process.env;
console.log("Environment:", process.env.ENV);
const client = new pg_1.Pool({
    host: DB_HOST,
    database: process.env.ENV === 'test' ? process.env.POSTGRES_TEST_DB : DB_NAME,
    user: DB_USER,
    password: DB_PASSWORD,
});
exports.default = client;
