const express = require("express");

const router = express.Router();

// Temporary notes data
let notes = [
    {
        id: 1,
        title: "Learn Node.js",
        content: "Build my first REST API"
    },
    {
        id: 2,
        title: "Test with Postman",
        content: "Practice GET, POST, PUT and DELETE"
    }
];

// GET all notes
router.get("/", (req, res) => {
    res.status(200).json(notes);
});

// GET a single note
router.get("/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const note = notes.find(note => note.id === id);

    if (!note) {
        return res.status(404).json({
            message: "Note not found"
        });
    }

    res.status(200).json(note);
});

// POST - Create a new note
router.post("/", (req, res) => {
    const { title, content } = req.body;

    if (!title || title.trim() === "") {
        return res.status(400).json({
            message: "Title is required"
        });
    }

    const newNote = {
        id: notes.length > 0 ? notes[notes.length - 1].id + 1 : 1,
        title: title,
        content: content || ""
    };

    notes.push(newNote);

    res.status(201).json(newNote);
});

// PUT - Update a note
router.put("/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const note = notes.find(note => note.id === id);

    if (!note) {
        return res.status(404).json({
            message: "Note not found"
        });
    }

    const { title, content } = req.body;

    if (!title || title.trim() === "") {
        return res.status(400).json({
            message: "Title is required"
        });
    }

    note.title = title;
    note.content = content || "";

    res.status(200).json(note);
});

// DELETE - Delete a note
router.delete("/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const noteExists = notes.some(note => note.id === id);

    if (!noteExists) {
        return res.status(404).json({
            message: "Note not found"
        });
    }

    notes = notes.filter(note => note.id !== id);

    res.status(200).json({
        message: "Note deleted successfully"
    });
});

module.exports = router;