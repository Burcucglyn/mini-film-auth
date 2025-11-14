const mongoose = require('mongoose')

const filmSchema = new mongoose.Schema({
  title : String,
  year : String,
  genre : String,
  director : String,
  rating : Number
})

// Export model and force the collection name to "ColFilms"
module.exports = mongoose.model('ColFilms', filmSchema, 'ColFilms')


