const express = require('express');
const router = express.Router();
const answerDB = require('../models/Answer');

router.post('/', async (req, res) => {
    try {
        const { answer, questionId, user } = req.body;

        // Validate input data
        if (!answer || !questionId || !user) {
            return res.status(400).send({
                status: false,
                message: "All fields are required"
            });
        }

        const newAnswer = await answerDB.create({
            answer: answer,
            questionId: questionId,
            user: user,
        });

        res.status(201).send({
            status: true,
            message: "Answer added successfully",
            answer: newAnswer // Optionally return the created answer
        });
    } catch (e) {
        console.error("Error adding answer:", e);
        res.status(500).send({
            status: false,
            message: "Error adding answer",
            error: e.message // Include the error message for debugging
        });
    }
});

module.exports = router;
