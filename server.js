import express from 'express'
import cors from 'cors'
import { configDotenv } from 'dotenv'

configDotenv();

const app = express()

const port = 3000;

app.get("/",(req,res)=>{
    res.send("phonePay backend system is running")
})
 
app.listen(port,()=>console.log(`server are running :${port}`))

 

