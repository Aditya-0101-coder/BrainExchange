const express = require('express');
const router = express.Router();
const questionDB = require('../models/Question');
const mongoose = require('mongoose');


router.post('/', async (req, res) => {
    try {
        const { questionName, questionUrl, user, category } = req.body;

        // Validate input data
        if (!questionName || !user || !category) {
            return res.status(400).send({
                status: false,
                message: "Question name, user, and category are required"
            });
        }

        const newQuestion = await questionDB.create({
            questionName: questionName,
            questionUrl: questionUrl,
            user: user,
            category: category
        });

        res.status(201).send({
            status: true,
            message: "Question added successfully",
            question: newQuestion
        });
    } catch (e) {
        console.error("Error adding question:", e);
        res.status(500).send({
            status: false,
            message: "Error while adding question",
            error: e.message
        });
    }
});


router.get('/', async (req, res) => {
    try {
        const questions = await questionDB.aggregate([
            {
                $lookup: {
                    from: "answers", // collection to join
                    localField: "_id", // field from input doc
                    foreignField: "questionId", // field from the collection to join
                    as: "allAnswers" // output field
                }
            },
        ]);

        res.status(200).send(questions);
    } catch (e) {
        console.error("Error fetching questions:", e);
        res.status(500).send({
            status: false,
            message: "Unexpected error!",
            error: e.message // Include the error message for debugging
        });
    }
});

//*************** */
router.get('/', async (req, res) => {
    try {
        const questions = await questionDB.aggregate([
            {
                $lookup: {
                    from: "answers", // Verify collection name matches exactly
                    localField: "_id",
                    foreignField: "questionId", 
                    as: "allAnswers"
                }
            },
            {
                $addFields: {
                    votesCount: { $size: "$votes" },
                    // Add default category if missing
                    category: { $ifNull: ["$category", "Public"] }
                }
            }
        ]);

        res.status(200).send(questions);
    } catch (e) {
        console.error("Detailed error:", e);
        res.status(500).send({
            status: false,
            message: "Database query failed",
            error: e.message,
            stack: e.stack // Remove in production
        });
    }
});


module.exports = router;

