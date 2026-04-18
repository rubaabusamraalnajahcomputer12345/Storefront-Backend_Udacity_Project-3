/* Replace with your SQL commands  for orders table */
CREATE TABLE orders (
    id SERIAL PRIMARY KEY,
    userId INTEGER NOT NULL,
    status VARCHAR(255) NOT NULL,
    FOREIGN KEY (userId) REFERENCES users(id)
);

