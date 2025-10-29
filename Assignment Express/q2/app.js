const express = require('express');
const app = express();
app.get("/",(req,resp)=>{
    resp.json("Welcome user")
})

app.get("/home",(req,resp)=>{
    resp.json("Home page")
})

app.get("/about",(req,resp)=>{
    resp.json("About Page")
})
app.listen(3000,()=>{
    console.log("running");
})