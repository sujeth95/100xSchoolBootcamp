const express = require('express');
const app = express();  // instance of a server
const { z } = require("zod");
const fs = require('fs');
const mongoose = require("mongoose");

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

app.post("/notes", (req, res) => {  // Adding notes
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

        let result = Todo.create({
            title: data.title,
            description: data.description
        })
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

app.get("/notes", (req, res) => {  // Getting all notes
    res.status(200).json(notes);
})

app.put("/notes/:id", (req, res) => {  // Edit notes.
    const index = req.params.id;
    notes[index].title = req.body.title;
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
const PORT = 3000;
app.listen(PORT, () => {  // run the server
    console.log(`Listening on port ${PORT}`);
})