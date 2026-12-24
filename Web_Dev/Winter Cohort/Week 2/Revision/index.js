const express = require('express');
const app = express();  // instance of a server

app.use(express.json()); //middleware

let notes = [];

app.get("/", (req, res) => {  // Home page
    res.send("Hello world!!")
})

app.post("/notes", (req, res) => {  // Adding notes
    // console.log(req.body);
    notes.push(req.body);
    res.status(201).send("NOTE CREATED SUCCESSFULLY.")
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

const PORT = 3000;
app.listen(PORT, () => {  // run the server
    console.log(`Listening on port ${PORT}`);
})