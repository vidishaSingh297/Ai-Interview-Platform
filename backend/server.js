const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/submit", (req, res) => {
    const userAnswer = req.body.answer;

    let feedback = "";
    let score = 0;

    if (!userAnswer || userAnswer.trim().length < 20) {
        feedback = "Your answer is too short. Try to explain more about yourself.";
        score = 2;
    } 
    else if (userAnswer.trim().length < 50) {
        feedback = "Good start! Try to include more details.";
        score = 5;
    } 
    else {
        feedback = "Excellent answer! Very well explained.";
        score = 10;
    }

    res.json({
        message: "Answer received successfully!",
        yourAnswer: userAnswer,
        feedback: feedback,
        score: score
    });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});