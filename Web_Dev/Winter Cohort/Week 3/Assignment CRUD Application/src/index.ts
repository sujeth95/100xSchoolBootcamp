import dns from 'dns';
dns.setServers(['8.8.8.8', '8.8.4.4'])

import express from 'express'
import { TodoRouter } from './routes/todo.routes';
import mongoose from 'mongoose';
const app = express();

app.use(express.json());
app.use("/user", TodoRouter);

try{
    await mongoose.connect(process.env.Mongo_CONNECT || '')
    console.log("MongoDB connected successfully.")
    
    const PORT = process.env.Port;
    app.listen(PORT, () => {
        console.log(`Server running on Port ${PORT}`)
    })
} catch(err){
    console.error("Connection failed. Please try again later.")
    process.exit(1);
}