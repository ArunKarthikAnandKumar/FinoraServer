var express=require('express')

var dotenv=require('dotenv')
const connectDB = require('./config/db')
dotenv.config()


var app=express()



app.listen(process.env.PORT,()=>{
    console.log('Backend Server is Running on Port: http://localhost:'+process.env.PORT)
    connectDB()
})