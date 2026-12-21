require("dotenv").config();

const express = require("express");
const { askAgent } = require("./ai-agent");

const app = express();

app.use(express.json());
app.use(express.static("public"));

app.post("/api/chat", async(req, res) => {
    try {
        const { query } = req.body;

        if (!query || typeof query !== "string" || !query.trim()) {
            return res.status(400).json({
                error: "Please enter a restaurant question."
            });
        }

        const answer = await askAgent(query);

        res.json({
            answer: answer
        });

    } catch (error) {
        console.error("Agent error:", error);

        res.status(500).json({
            error: "Something went wrong. Please try again."
        });
    }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});