// *** Connecting to a Postgres database from Node.js ***

// As opposed to what we are doing in this example, 
// in reality you would store your configuration details in a separate file
// with restrictive permissions. 

const Pool = require('pg').Pool
const pool = new Pool({
  user: 'captain',
  host: 'localhost',
  database: 'cricket_db',
  password: 'stallions',
  port: 5432,
})

// *** GET all players ***
//! Our first endpoint will be a GET request. 
//? We can put the raw SQL that will interact with the `cricket_db` database inside the pool.query(). 
//? We will SELECT all players and order by ID.

const getPlayers = (req, res) => {
    pool.query('SELECT * FROM players ORDER BY player_id ASC', (error, results) => {
      if (error) {
        throw error
      }
      res.status(200).json(results.rows)
    })
  }

  // *** GET a single player by ID ***
  
  const getPlayerByID = (req, res) => {
    const player_id = parseInt(req.params.player_id)
  
    pool.query('SELECT * FROM players WHERE player_id = $1', [player_id], (error, results) => {
      if (error) {
        throw error
      }
      res.status(200).json(results.rows)
    })
  }

// *** POST a new player ***
//! 

const createPlayer = (req, res) => {
    const { player_name, role, jersey_number, runs, wickets, catches } = req.body
  
    pool.query('INSERT INTO players (player_name, role, jersey_number, runs, wickets, catches) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *', [player_name, role, jersey_number, runs, wickets, catches], (error, results) => 
    {
      if (error) {
        throw error
      }
      res.status(201).send(`Player added with name: ${results.rows[0].player_name}`)
    })
  }

// *** PUT updated data in an existing player ***


//! Update the total runs scored by a specific player after a match, and a change in their jersey number

const updatePlayer = (req, res) => {
    const player_id = parseInt(req.params.player_id)
    const { jersey_number, runs } = req.body
  
    pool.query(
      'UPDATE players SET jersey_number = $1, runs = $2 WHERE player_id = $3', 
      [jersey_number, runs, player_id],
      (error, results) => {
        if (error) {
          throw error
        }
        res.status(200).send(`Player modified with ID: ${player_id}`)
      }
    )
  }
  
// *** DELETE an existing player ***
//! 

const deletePlayer = (req, res) => {
    const player_id = parseInt(req.params.player_id)
  
    pool.query('DELETE FROM players WHERE player_id = $1', [player_id], (error, results) => {
      if (error) {
        throw error
      }
      res.status(200).send(`This player is deleted: ${player_id}`)
    })
  }

// *** Exporting the CRUD functions in a REST API ***

module.exports = {
    getPlayers,
    getPlayerByID,
    createPlayer,
    updatePlayer,
    deletePlayer,
  }

