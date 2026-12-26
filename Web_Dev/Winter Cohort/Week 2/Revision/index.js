const express = require('express');
const app = express();  // instance of a server
const { z } = require("zod");
const fs = require('fs');
const mongoose = require("mongoose");
require('dotenv').config({ quiet: true })

// Connect mongodb
async function connectDB() {
    await mongoose.connect(process.env.MONGO_CONNNECT);
    console.log("MongoDB connected successfully");
}

// Defining Schema 
const TodoSchema = new mongoose.Schema({
    title: { required: true, default: "TODO", type: String },
    description: { type: String, default: "" }
})
// Model creation
const Todo = mongoose.model("Todo", TodoSchema);

// zod in use
const createTodoSchema = z.object({   //This zod is a function which contains another functions inside it.
    title: z.string().min(1).max(30),
    description: z.string().min(1).max(100)
});

app.use(express.json()); //middleware

let notes = [];

app.get("/", (req, res) => {  // Home page
    res.send("Hello world!!")
})

app.post("/notes", async (req, res) => {  // Adding notes
    try {
        const { data, success } = createTodoSchema.safeParse(req.body)  // zod in use
        // success is a boolean
        if (!success) {
            return res.status(400).json({
                message: "Input error"
            })
        }

        // File based approach...
        // notes.push(data);
        // fs.writeFile('./db.json', () => { notes })

        // NOTE: It does not block the entire Express server. While one request waits for the database, Express can process other requests.
        // **NOTE: findOneAndUpdate({}, {}) -> Have two objects | findOneAndDelete({}) -> Have one object (Remember) 

        // Todo.create creates a todo in the db.
        let result = await Todo.create({
            title: data.title,
            description: data.description
        })
        // Optional but best practice to have a check if data is available in db or not.
        if (!result) {
            res.status(400).json({
                message: "Cannot create"
            })
        }

        res.status(201).json({
            success: true,
            message: "TODO created successfully",
            data: []
        })
    } catch (err) {
        return res.status(500).json({
            message: "Internal server error"
        })
    }
})

app.get("/notes", async (req, res) => {  // Getting all notes
    // making db call
    let result = await Todo.find();

    res.status(200).json({
        success: true,
        message: "Fetch successfully",
        data: result
    })
})

app.put("/notes/:id", async (req, res) => {  // Edit notes.
    const index = req.params.id;
    const data = req.body.title;
    // notes[index].title = req.body.title;

    let result = await Todo.findOneAndUpdate({
        _id: index
    }, {
        title: data
    })

    res.status(200).json({
        message: "Done!!"
    })
})

app.delete("/notes/:id", (req, res) => {
    const index = req.params.id;
    // notes[index] = null;
    delete notes[index]
    res.status(200).json({
        message: "Deleted Successfully"
    })
})

// notes = JSON.parse(fs.readFile("./db.json", "utf-8", () => {}))
connectDB();
const PORT = process.env.Port;
app.listen(PORT, () => {  // run the server
    console.log(`Listening on port ${PORT}`);
})