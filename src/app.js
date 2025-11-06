
const express = require("express")

const app = express();
app.use((req,res)=>{
   res.send("Information given from server")
})

app.use("/test",(req,res)=>{
   res.send("Information given ")
})

app.listen(7777,()=>{
    console.log("Server Running ......")
})

console.log("this is file")