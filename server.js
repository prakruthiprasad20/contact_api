import express from "express";
import mongoose from "mongoose";
import bodyParser from 'express';
// import { register } from './Controllers/user.js'
import userRouter from './Routes/user.js'
import contactRouter from './Routes/contact.js' 
import { config } from "dotenv";


const app=express();
// Middleware to parse JSON
//app.use(express.json());

app.use(bodyParser.json())

// .env setup
config({path:'.env'})

// user Routes
// common router for regiter or login etc...
app.use('/api/user', userRouter);


// contact Router 
app.use('/api/contact', contactRouter);



// home route
app.get('/', (req, res)=>{
    res.json({message: 'This is home route working'})

})





mongoose.connect(process.env.MONGO_URI, {
    dbName: "NodeJs_Mastery_Course", 
})
.then(()=>console.log("MongoDb Connected..!"))
.catch((err)=>console.log(err));

const port=process.env.PORT;
app.listen(port, ()=>console.log(`Server is running on port ${port}`))
