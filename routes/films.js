const express = require('express')
const router = express.Router()

const Film = require('../models/Film') // match the actual filename (case-sensitive)

const verifyToken = require('../verifyToken')

router.get('/', verifyToken, async(req,res) =>{
    try{
        const films = await Film.find()
        res.send(films)
    }catch(err){
        res.status(400).send({message:err})
    }
})

router.get('/', async (req, res) => {
  try {
    const films = await Film.find()
    res.json(films)
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: err.message || 'Server error' })
  }
})

module.exports = router
