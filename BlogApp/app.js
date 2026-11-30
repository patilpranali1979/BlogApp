const express = require('express');
const session = require('express-session');
const { connectDB } = require('./db');
const router = require('./router/userRouter');
const broute = require('./router/blogRouter');
const methodOverride = require('method-override');

const app = express()

connectDB()

app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.use(session({
    secret:"t xfmndbsnf",
    resave:false,
    saveUninitialized:false
}))

app.use(methodOverride("_method"))

app.set("view engine","ejs")

app.use("/",router)
app.use("/",broute)

app.listen(3000,()=>{
    console.log("running...");
})