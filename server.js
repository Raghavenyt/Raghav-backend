const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Temporary database (you can replace with MongoDB later)
let aiTools = [
    {
        id: 1,
        name: "ChatGPT",
        description: "AI chatbot for conversations",
        category: "Chat",
        website: "https://chat.openai.com"
    },
    {
        id: 2,
        name: "Midjourney",
        description: "AI image generator",
        category: "Image",
        website: "https://midjourney.com"
    }
];

// -------------------- ROUTES -------------------- //

// Home route
app.get("/", (req, res) => {
    res.send("AI Tools Backend is Running!");
});

// Get all AI tools
app.get("/api/tools", (req, res) => {
    res.json(aiTools);
});

// Get a single tool by ID
app.get("/api/tools/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const tool = aiTools.find(t => t.id === id);

    if (!tool) {
        return res.status(404).json({ message: "Tool not found" });
    }

    res.json(tool);
});

// Add a new AI tool
app.post("/api/tools", (req, res) => {
    const { name, description, category, website } = req.body;

    const newTool = {
        id: aiTools.length + 1,
        name,
        description,
        category,
        website
    };

    aiTools.push(newTool);

    res.json({ message: "Tool added successfully", tool: newTool });
});

// -------------------- START SERVER -------------------- //

app.listen(5000, () => {
    console.log("Backend running on http://localhost:5000");
});
