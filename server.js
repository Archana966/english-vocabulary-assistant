
const express = require("express");
const dotenv = require("dotenv");
const path = require("path");
const OpenAI = require("openai");

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(__dirname));

const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

// AI Quiz Question Generator
app.post("/api/generate-question", async (req, res) => {
    try {
        const { type, difficulty, previousWords = [] } = req.body;

        if (!process.env.OPENAI_API_KEY ||
            process.env.OPENAI_API_KEY === "your_api_key_here") {
            return res.status(400).json({
                error: "Please add your OpenAI API key in the .env file."
            });
        }

        const response = await client.responses.create({
            model: process.env.OPENAI_MODEL || "gpt-6.3-astra",

            instructions: `
            You are an English vocabulary quiz generator.
            Create one original English vocabulary question.

            Question type: ${type}
            Difficulty: ${difficulty}

            Avoid these previously used words:
            ${previousWords.join(", ")}

            Return only valid JSON in this format:
            {
              "word": "example",
              "question": "What does example mean?",
              "options": ["Option A", "Option B", "Option C", "Option D"],
              "answerIndex": 0,
              "explanation": "Short explanation"
            }

            answerIndex must be a number from 0 to 3.
            Make sure only one option is correct.
            `,

            input: "Generate one vocabulary quiz question. Return the result as JSON.",

            text: {
                format: {
                    type: "json_object"
                }
            }
        });

        const question = JSON.parse(response.output_text);

        if (
            !question.word ||
            !question.question ||
            !Array.isArray(question.options) ||
            question.options.length !== 4 ||
            !Number.isInteger(question.answerIndex) ||
            question.answerIndex < 0 ||
            question.answerIndex > 3
        ) {
            throw new Error("Invalid question format from AI.");
        }

        res.json(question);

    } catch (error) {
        console.error("Quiz error:", error.message);

        res.status(500).json({
            error: "Unable to generate question. Please try again."
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

