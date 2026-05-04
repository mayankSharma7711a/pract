const express = require("express")
const connectDB = require("./connection/cons")
const app = express()
const dotenv = require('dotenv');
const bookRoutes = require('./Routes/bookroutes');

app.use(express.json())
connectDB();
require('dotenv').config();


app.use('/books' , bookRoutes);

app.listen(5000,()=>{
    console.log("server start")
})