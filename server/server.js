const express = require("express");

const app = express();

app.listen(5000, ()=> console.log("Server is running on PORT - 5000"));

app.get("/api/getUser",(req,res)=>{
  res.send("This is an example API to demonstrate CORS operation...")
})

