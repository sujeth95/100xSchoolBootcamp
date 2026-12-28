import dns from 'dns';
dns.setServers(['8.8.8.8', '8.8.4.4']);

import express from 'express';
import authRoutes from './routes/user.route';
import CourseRouter from './routes/auth.route';
import mongoose from 'mongoose';

const app = express();

app.use(express.json());

app.use("/api/v1/auth", authRoutes)
app.use("/api/v1/courses", CourseRouter)

try {
    await mongoose.connect(process.env.MONGODB_URL || 'undefined')
    console.log("Mongoose connected successfully")

    const PORT = Number(process.env.Port || 2000);
    app.listen(PORT, () => {
        console.log(`Server running on Port ${PORT}`)
    });
} catch (err) {
    console.error("Connection failed")
    process.exit(1)
}