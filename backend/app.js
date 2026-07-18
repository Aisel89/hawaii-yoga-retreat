const express = require("express");

const app = express();

app.get("/students",(req,res)=>{

 res.json([
  {
   name:"John"
  }
 ]);

});

app.listen(5000);

