# Storefront API Backend

A RESTful backend API for a storefront application built with **Node.js**, **Express**, **TypeScript**, **PostgreSQL**, and **JWT authentication**.

-----------------------------------------------------------------------------------

## Package Installation

-yarn install


## Environment Variables

Create a `.env` file in the project root with the following variables:


 DB_HOST=localhost
 DB_PORT=5432
 DB_USER=postgres
 DB_PASSWORD=12345
 DB_NAME=storefront_backend
 POSTGRES_TEST_DB=storefront_backend_test
 ENV=dev
 SALT_ROUNDS=10
 BCRYPT_PASSWORD=secretpassword
 TOKEN_SECRET=secretkey
 



> **Important Note:** The `.env` file is excluded from the repository via `.gitignore`. Use the values above to recreate it locally.



## Database Setup and Connection

The backend connects to a **PostgreSQL** database. The `ENV` variable controls which database is used:

| `ENV` value | Database used               |
|-------------|-----------------------------|
| `dev`       | `storefront_backend`        |
| `test`      | `storefront_backend_test`   |

### Ports

| Service             | Port   |
|------------         |--------|
| Backend/Server      | `3000` |
| PostgreSQL/DataBase | `5432` |

------------------------------------------------------------------------------------------------
## Running the DataBase

If PostgreSQL is already installed locally, make sure it is running and accessible on `localhost:5432` with the credentials in my `.env` file.

Then manually create the databases:(Create these two databases one for development and the other for testing)

sql
-CREATE DATABASE storefront_backend;
-CREATE DATABASE storefront_backend_test;


------------------------------------------------------------------------------------------------

## Run Migrations

After the database is running, apply migrations to create all tables:


- db-migrate up



Each migration has a matching `up` and `down` file. To rollback:


- db-migrate down


## Start the Backend

Compile TypeScript and start the server:

npm run tsc (to compile typescript files)
npm run start (to start server)


The server runs at: `http://localhost:3000`:
If running successfully it will appear like this on terminal:

Environment: dev
starting app on: 0.0.0.0:3000
✅ Database connected successfully!

--------------------------------------------------------------------------
## Running Routes
In REQUIREMENTS.md file , you will find what routes im my project and how you will test each one of them.

--------------------------------------------------------------------------------------------

## Run Tests


-yarn test


This command:
1. Compiles TypeScript
2. Runs migrations on the test database
3. Executes the full Jasmine test suite (unit tests + endpoint tests)



