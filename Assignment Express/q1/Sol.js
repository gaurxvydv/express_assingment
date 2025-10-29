const express = require('express');
const app = express();

app.get("/",(req,resp)=>{
    resp.json("Welcome to Express.j Application.....")
})

app.listen(4000,()=>{
    console.log("Running");
    
})