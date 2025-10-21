---
CONTENT HERE IS MARKED FOR YOU TO COMPLETE BEFORE THE LECTURE
---
## You have already learned to use Postgres in the DB segment of CSE1500. We will now learn to use Node.js with Postgres.

---
### node-postgres

In this lecture you will learn to use `node-postgres`. Also referred to as `pg`, `node-postgres` is a non-blocking PostgreSQL client for Node.js. Essentially, node-postgres is a collection of Node.js modules for interfacing with a PostgreSQL database.

---

### PostgreSQL
PostgreSQL, commonly referred to as Postgres, is a free, open source relational database management system. 


Follow these steps to get started: 
1. Install `postgresql` (use the necessary installation process depending on your OS). The examples below cater to the macOS:
```
brew install postgresql@15 
```
2. In completing the installation you can get `postgresql` running by using `brew services start` as follows: 
```
brew services start postgresql
```

3. We can connect to the default postgres database with the default login information and no option flags:
```
psql postgres
```
4. This should allow you to enter into a new connection. This would now take you inside psql in the postgres database. The prompt ends with a # to denote that you are logged in as the superuser, or root:

```
postgres=#
```
5. Commands within psql start with a backslash `\`. To test your first command, you can check what database, user, and port you have connected to using the `\conninfo` command. Here is an example:

![alt text](example.png)

---
6. For the sake of this example in the lecture, let us consider the scenario of a cricket team with players with correspoinding statistics, and a team captain having privileges to create a relevant database ("cricket_db").

```
postgres=# CREATE ROLE captain WITH LOGIN PASSWORD 'stallions';
postgres=# ALTER ROLE captain CREATEDB;
```
By using the command `\du`, you can list all roles and users. 
![alt text](example2.png)

---
7. Connect to postgres as the user, `captain`, and create a database where all details related to the cricket team can be stored.

- ```psql -d postgres -U captain```
- ``` CREATE DATABASE cricket_db;``` 
- ``` GRANT ALL PRIVILEGES ON cricket_db TO captain; ```
---
8. Connect to the cricket_db database (using `\c`) and create a table to store data about players. Follow the example below:

- ```\c cricket_db```
- ```
    CREATE TABLE players (
    player_id SERIAL PRIMARY KEY,
    player_name VARCHAR(255) NOT NULL,
    role VARCHAR(50) CHECK (role IN ('batter', 'bowler', 'wicket-keeper')),
    jersey_number INTEGER UNIQUE CHECK (jersey_number BETWEEN 0 AND 100),
    runs INTEGER CHECK (runs BETWEEN 250 AND 10000),
    wickets INTEGER CHECK (wickets BETWEEN 9 AND 300),
    catches INTEGER CHECK (catches BETWEEN 5 AND 90)
    );
    ```
---
9. Next, let us add some data to the players table. Follow the example below: 
```
INSERT INTO players (player_name, role, jersey_number, runs, wickets, catches)
VALUES
    ('Player21', 'batter', 30, 1200, 10, 8),
    ('Player22', 'bowler', 42, 600, 18, 5),
    ('Player23', 'wicket-keeper', 53, 800, 12, 12),
    ('Player24', 'batter', 64, 3500, 15, 20),
    ('Player25', 'bowler', 76, 900, 25, 9),
    ('Player26', 'wicket-keeper', 87, 1800, 11, 15),
    ('Player27', 'batter', 98, 5000, 22, 18),
    ('Player28', 'bowler', 11, 750, 20, 7),
    ('Player29', 'wicket-keeper', 23, 2200, 10, 25),
    ('Player30', 'batter', 35, 2800, 12, 10),
    ('Player31', 'bowler', 46, 1200, 30, 6),
    ('Player32', 'wicket-keeper', 58, 1600, 13, 22),
    ('Player33', 'batter', 69, 4000, 18, 15),
    ('Player34', 'bowler', 71, 800, 23, 8),
    ('Player35', 'wicket-keeper', 83, 2500, 15, 20),
    ('Player36', 'batter', 95, 6000, 20, 25),
    ('Player37', 'bowler', 7, 1000, 15, 10),
    ('Player38', 'wicket-keeper', 18, 1500, 14, 14),
    ('Player39', 'batter', 29, 4500, 15, 18),
    ('Player40', 'bowler', 40, 850, 28, 12);
```

---
THE LIVE LECTURE WILL BEGIN HERE!
---

## Setting up Node.js App and an Express Server

1. To create a project with your preferred directory, navigate to it and use the following: 

- ```mkdir node-postgres```
- ```cd node-postgres```

2. Next, run `npm init -y` to create a `package.json` file in the `node-postgres` directory.

3. Use the following to install Express for the server and `pg` to connect to PostgreSQL: ```npm i express pg```.

At this stage, you will have the required dependencies loaded into the folder `node_modules` inside the `node-postgres` directory along with the `package.json` file.

> LET THE FUN BEGIN!

4. Create an `index.js` file to power the server. You should now be familiar with `express`, the `body-parser` middleware and how to set the *app* and *port* variables. See the following example: 
```
const express = require('express')
const bodyParser = require('body-parser')
const app = express()
const port = 3000

app.use(bodyParser.json())
app.use(
  bodyParser.urlencoded({
    extended: true,
  })
)
```
5. Create a route to listen for a `GET` request on the root `/` URL and return a JSON response, and set the app to listen on your desired port:
```
app.get('/', (req, res) => {
  res.json({ info: 'Node.js, Express, and Postgres on a platter!' })
})

app.listen(port, () => {
  console.log(`Your app is running on port ${port}.`)
})
```

6. As you have been doing in this course, use the terminal to start the server as follows: 
```node index.js```.

7. Make a request using your browser client and accessing the localhost at the port 3000 as follows: ```http://localhost:3000```. You should see the static JSON response that was set earlier.

> At this stage, the `Express` server is running and sending a static `JSON` response. To be able to support dynamic queries, we need to connect to `Postgres` from `Node.js`.

----

## Connecting to our Postgres Database (`cricket_db`) with Node.js

To enable frequent queries within your application you should use a connection pool. `node-postgres` has a built-in connection pooling via the `pg-pool` module.

Read more about connection pooling here: [pooling](https://node-postgres.com/features/pooling).

1. Create a file called `queries.js` and set up the configuration of your PostgreSQL connection:
```
const Pool = require('pg').Pool
const pool = new Pool({
  user: 'captain',
  host: 'localhost',
  database: 'api',
  password: 'stallions',
  port: 5432,
})
```

2. Create different routes for the `CRUD` operations you want to support in the `queries.js` file.

3. Finally, to access the CRUD function from `index.js` you will need to export them. Export the CRUD functions in a REST API using `module.exports` as follows:
```
module.exports = {
  getPlayers,
  getPlayerById,
  createPlayer,
  updatePlayer,
  deletePlayer,
}
```
## Setting up CRUD functions in a REST API

1. To get all the exported functions from `queries.js`, assign it to a variable as follows: ```const db = require('./queries')```

2. For each endpoint, set the HTTP request method, the endpoint URL path, and the relevant function as follows:
- ```app.get('/players', db.getPlayers)```
- ```app.get('/players/:player_id', db.getPlayerById)```
- ```app.post('/players', db.createPlayer)```
- ```app.put('/players/:player_id', db.updatePlayer)```
- ```app.delete('/players/:player_id', db.deletePlayer)```

> VOILA! You now have a server, a database, and an API all set up. You can start up the server by running `node index.js`.

3. If you go to http://localhost:3000/players  or http://localhost:3000/players/36, you’ll see the JSON response of the two GET requests.

4. Install the `Thunder Client` VS Code extension to test the `PUT`, `POST`, and `DELETE` requests. Example requests (URI, body) are shared below:

        `PUT` 
        - http://localhost:3000/players/34
        - Request Body:  
        {
            "jersey_number":27,
              "runs":5661
              }


        `POST` 
        - http://localhost:3000/players
        - Request Body:  
        {
                "player_id": 63,
                "player_name": "Player63",
                "role": "bowler",
                "jersey_number": 63,
                "runs": 3254,
                "wickets": 300,
                "catches": 72
                }

        `DELETE` 
        - http://localhost:3000/players/60

That's all folks!


> Credits: This is based on a tutorial by Tania [https://tania.dev].

