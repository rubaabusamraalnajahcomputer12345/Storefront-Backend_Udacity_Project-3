"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserStore = void 0;
const database_1 = __importDefault(require("../database"));
const bcrypt_1 = __importDefault(require("bcrypt"));
class UserStore {
    //First method to get all users with token authentication
    async index() {
        try {
            const conn = await database_1.default.connect();
            const sql = "SELECT id, firstname, lastname FROM users";
            const result = await conn.query(sql);
            conn.release();
            return result.rows;
        }
        catch (err) {
            throw new Error(`Could not get users. Error: ${err}`);
        }
    }
    ;
    //Second method to show a specific user by id with token authentication
    async show(id) {
        try {
            const sql = 'SELECT id, firstname, lastname FROM users WHERE id=($1)';
            // @ts-ignore
            const conn = await database_1.default.connect();
            const result = await conn.query(sql, [id]);
            conn.release();
            return result.rows[0];
        }
        catch (err) {
            throw new Error(`Could not find user ${id}. Error: ${err}`);
        }
    }
    ;
    //Third method to create a new user with token authentication and password hashing
    async create(u) {
        const saltRounds = process.env.SALT_ROUNDS || '10';
        const pepper = process.env.BCRYPT_PASSWORD;
        try {
            const sql = 'INSERT INTO users (firstname, lastname, password) VALUES($1, $2, $3) RETURNING id, firstname, lastname';
            // @ts-ignore
            const conn = await database_1.default.connect();
            const result = await conn
                .query(sql, [u.firstname, u.lastname, bcrypt_1.default.hashSync(u.password + pepper, parseInt(saltRounds))]);
            console.log("User created in database"); // Debug log to confirm user creation
            const user = result.rows[0];
            conn.release();
            return user;
        }
        catch (err) {
            console.error("Create user error:", err);
            throw new Error(`Could not add new user ${u.firstname} ${u.lastname}. Error: ${err}`);
        }
    }
    //Fourth method to authenticate user and generate token
    async authenticate(firstName, lastName, password) {
        console.log("PEPPER:", process.env.BCRYPT_PASSWORD);
        try {
            const conn = await database_1.default.connect();
            console.log("Connected to database for authentication"); // Debug log to confirm database connection
            const sql = 'SELECT * FROM users WHERE firstname=($1) AND lastname=($2)';
            const result = await conn.query(sql, [firstName, lastName]);
            if (result.rows.length > 0) {
                const user = result.rows[0];
                if (bcrypt_1.default.compareSync(password + process.env.BCRYPT_PASSWORD, user.password)) {
                    conn.release();
                    return user;
                }
            }
            conn.release();
            return null;
        }
        catch (err) {
            throw new Error(`Could not authenticate user. Error: ${err}`);
        }
    }
    //Fifth method to delete a user by id with token authentication
    async delete(id) {
        try {
            const sql = 'DELETE FROM users WHERE id=($1) RETURNING *';
            const conn = await database_1.default.connect();
            const result = await conn.query(sql, [id]);
            conn.release();
            return result.rows[0];
        }
        catch (err) {
            throw new Error(`Could not delete user ${id}. Error: ${err}`);
        }
    }
    //Sixth method to update a user by id with token authentication and password hashing
    async update(id, u) {
        const saltRounds = process.env.SALT_ROUNDS || '10';
        const pepper = process.env.BCRYPT_PASSWORD;
        console.log("PEPPER:", process.env.BCRYPT_PASSWORD);
        try {
            const sql = 'UPDATE users SET firstname=($1), lastname=($2), password=($3) WHERE id=($4) RETURNING *';
            const conn = await database_1.default.connect();
            const result = await conn.query(sql, [u.firstname, u.lastname, bcrypt_1.default.hashSync(u.password + pepper, parseInt(saltRounds)), id]);
            conn.release();
            return result.rows[0];
        }
        catch (err) {
            throw new Error(`Could not update user ${id}. Error: ${err}`);
        }
    }
}
exports.UserStore = UserStore;
