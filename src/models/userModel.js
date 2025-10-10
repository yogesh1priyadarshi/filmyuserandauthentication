const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    fullName: {
        type: String,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true
    },
    userName: {
        type: String,
        unique: true
    },
    password: {
        type: String,
        required: true
    },

    // Movies the user has viewed
    viewedMovies: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Movie"   // refers to Movie collection
    }],

    // Movies the user has bookmarked
    bookmarkedMovies: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Movie"
    }],
        // Communities joined
    communities: [{
        communityId: { type: mongoose.Schema.Types.ObjectId, ref: "Community" },
        role: { type: String, enum: ["admin", "moderator", "member"], default: "member" }
    }]
},
{ timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
