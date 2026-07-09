const dotenv = require('dotenv').config() //making .env file available
const express = require('express')
const morgan = require('morgan')
const mongoose = require('mongoose')
const app = express()
const dns = require("node:dns");

dns.setServers(["8.8.8.8", "1.1.1.1"])

mongoose.connect(process.env.MONGODB_URI)
mongoose.connection.on('connected', ()=>{
    console.log(`connected to mongoDB: ${mongoose.connection.name}`)
})

const Fruit = require('./models/fruit.js')

app.use(morgan('dev'))

app.get('/', async function(req,res){
    res.render('home.ejs')
})

app.get('/fruits',async (req,res)=>{
    //create fruit object
    const fruitData={}
    fruitData.name='mango'
    fruitData.isReadyToEat = true
    //use mongoose method to add it to db
   await Fruit.create(fruitData)
    //view it
    let createdFruit = await Fruit.create (fruitData)
    res.send(createdFruit)
})

app.listen(3000, ()=>{
    console.log('listening twin')
})