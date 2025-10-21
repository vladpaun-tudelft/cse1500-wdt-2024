const express = require('express')
const bodyParser = require('body-parser')
const app = express()
const db = require('./queries')
const port = 3000

app.use(bodyParser.json())
app.use(
  bodyParser.urlencoded({
    extended: true,
  })
)

app.get('/', (request, response) => {
    response.json({ info: 'Node.js, Express, and Postgres' })
  })

app.get('/players', db.getPlayers)
app.get('/players/:player_id', db.getPlayerByID)
app.post('/players', db.createPlayer)
app.put('/players/:player_id', db.updatePlayer)
app.delete('/players/:player_id', db.deletePlayer)
  

app.listen(port, () => {
    console.log(`Your app is running on port ${port}.`)
  })

