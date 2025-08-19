const mongoose = require("mongoose");

const QuestionSchema = new mongoose.Schema({
    questionName: {
        type: String,
        required: true
    },
    questionUrl: {
        type: String,
        default: '' // Default to an empty string if no URL is provided
    },
    createdAt: {
        type: Date,
        default: Date.now(),
    },
    user: {
        type: Object,
        required: true
    },
    category: {
        type: String,
        required: true,
        default: 'Public'
    },
});

module.exports = mongoose.model("Questions", QuestionSchema);
