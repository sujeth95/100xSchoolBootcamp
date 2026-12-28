import dns from 'dns';
dns.setServers(['8.8.8.8', '8.8.4.4']);

// import express from 'express';
// import authRoutes from './routes/user.route';
// import CourseRouter from './routes/auth.route';
// import mongoose from 'mongoose';

// const app = express();

// app.use(express.json());

// app.use("/api/v1/auth", authRoutes)
// app.use("/api/v1/courses", CourseRouter)

import express from 'express';
const app = express();
import mongoose from 'mongoose';

// Defining schema
const createSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true }
})
// Creating schema
const createNotes = mongoose.model("Note", createSchema)

app.use(express.json());

app.post('/notes', async (req, res) => {
    const title = req.body.title;
    const description = req.body.description;

    const result = await createNotes.create({
        title,
        description
    })
    if(!result){
        return res.status(500).json({
            message: "Cannot create"
        })
    }

    return res.status(201).json({
        message: "Notes created successfully"
    })
})

try {
    await mongoose.connect(process.env.MONGODB_URL || 'undefined')
    console.log("mongoose connected successfully")

    const PORT = Number(process.env.Port || 2000);
    app.listen(PORT, () => {
        console.log(`Server running on Port ${PORT}`)
    });
} catch (err) {
    console.error("Connection failed")
    process.exit(1)
}