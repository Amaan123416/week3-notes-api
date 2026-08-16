const express = require("express");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Notes routes
const notesRoutes = require("./routes/notes");
app.use("/api/notes", notesRoutes);

// Home route
app.get("/", (req, res) => {
    res.json({
        message: "Welcome to the Notes API!"
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});