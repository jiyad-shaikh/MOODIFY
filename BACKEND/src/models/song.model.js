const mongoose = require("mongoose");

const songSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "Title is required"],
        unique: [true, "Title is already in use"]
    },
    url: {
        type: String,
        required: [true, "URL is required"],
        unique: [true, "URL is already in use"]
    },
    posterUrl: {
        type: String,
        required: [true, "Poster URL is required"],
        unique: [true, "Poster URL is already in use"]
    }
})

const songModel = mongoose.model("Song", songSchema);

module.exports = songModel;