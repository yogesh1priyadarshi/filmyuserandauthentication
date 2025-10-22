const mongoose = require("mongoose");

const NotificationChannels = {
  inApp: { type: Boolean, default: true },
  email: { type: Boolean, default: true },
  push: { type: Boolean, default: false }, // enable only if device tokens present
};

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    userName: {
      type: String,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },

    // profile fields
    profileImage: {
      type: String,
      default: "",
    },
    dob: {
      type: Date,
      default: null,
    },
    gender: {
      type: String,
      enum: ["Male", "Female", "Other", ""],
      default: "",
    },
    phoneNumber: {
      type: String,
      default: "",
    },
    about: {
      type: String,
      default: "",
    },

    isPrivate: {
      type: Boolean,
      default: false,
    },

    // Movies the user has viewed
    viewedMovies: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Movie",
      },
    ],

    // Movies the user has bookmarked
    bookmarkedMovies: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Movie",
      },
    ],

    // Communities joined
    communities: [
      {
        communityId: { type: mongoose.Schema.Types.ObjectId, ref: "Community" },
        role: {
          type: String,
          enum: ["admin", "moderator", "member"],
          default: "member",
        },
      },
    ],

    notificationSettings: {
      // top-right master toggle in your mockup
      enabled: { type: Boolean, default: true },

      // optional quiet hours & digest (handy later)
      quietHours: {
        enabled: { type: Boolean, default: false },
        start: { type: String, default: "22:00" }, // "HH:mm" user local time
        end: { type: String, default: "07:00" },
        timezone: { type: String, default: "Asia/Kolkata" },
      },
      digest: {
        enabled: { type: Boolean, default: false },
        frequency: {
          type: String,
          enum: ["daily", "weekly"],
          default: "daily",
        },
        hour: { type: Number, min: 0, max: 23, default: 8 }, // send at 8 AM
      },

      // per-event preferences (your 4 rows)
      events: {
        replyToMyComment: { ...NotificationChannels },
        likeMyReview: { ...NotificationChannels },
        newFollower: { ...NotificationChannels },
        siteAnnouncements: { ...NotificationChannels }, // newsletters / announcements
      },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
