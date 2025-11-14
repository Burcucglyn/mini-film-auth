const express = require('express')                                // UNCHANGED: import express
const app = express()                                             // UNCHANGED: create app instance

const mongoose = require('mongoose')                              // NEW/UNCHANGED: import mongoose for MongoDB ORM
// const bodyParser = require('body-parser')                      // UNCHANGED: body parsing middleware (can be replaced by express.json())
require('dotenv/config')                                          // NEW: load .env into process.env

// use built-in parser (keeps behaviour of original comment: body parsing middleware)
app.use(express.json())

const filmsRoute = require('./routes/films') // name it filmsRoute
const authRoute = require('./routes/auth')

// NOTE: routes are mounted after successful DB connect below (server starts then)
// ...existing code...

// NEW: async function that handles connecting to MongoDB and errors in one place
async function connectToMongo() {
  try {
    mongoose.set('strictQuery', false);                           // NEW: suppress strictQuery warning / set default behavior
    const uri = process.env.DB_CONNECTOR;                         // NEW: read connection string from .env
    if (!uri) {
      console.error('Missing DB_CONNECTOR in .env');               // NEW: fail fast if env missing
      process.exit(1);
    }
    // await mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true });
    await mongoose.connect(uri);                                  // NEW: await connection (modern driver options are not necessary)
    console.log('Connected to MongoDB!');                         // NEW: success log
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);         // NEW: clear error log
    process.exit(1);                                              // NEW: exit on DB failure to avoid running an unconnected server
  }
}

// NEW: start the server only after DB connect resolves, mount routes AFTER parser
connectToMongo().then(async () => {
  // mount routes AFTER DB is ready and parser registered
  app.use('/api/film', filmsRoute)
  app.use('/api/user', authRoute)

  // optional debug (keeps behavior similar to earlier debug prints)
  try {
    const db = mongoose.connection.db
    console.log('Using DB:', db.databaseName)
  } catch (err) {
    console.error('DB debug error:', err)
  }

  const server = app.listen(3000, () =>{
    console.log('server passed the test and running.')
  })

  // graceful shutdown
  process.on('SIGINT', async () => {
    console.log('Shutting down...')
    try { await mongoose.disconnect() } catch(e) { /* ignore */ }
    server.close(() => process.exit(0))
  })
})

