// models/UserSettings.js
const mongoose = require("mongoose");

const PrivacySchema = new mongoose.Schema({
  visibility: {
    type: String,
    enum: ["public", "friends", "private"],
    default: "public",
  },
  twoFactorAuth: { type: Boolean, default: false },
});

const NotificationsSchema = new mongoose.Schema({
  push: { type: Boolean, default: true },
  email: { type: Boolean, default: true },
  marketingEmail: { type: Boolean, default: false }, // sample expansion
});

const AppSchema = new mongoose.Schema({
  theme: { type: String, enum: ["light", "dark"], default: "light" },
  language: { type: String, default: "en" },
});

const UserSettingsSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    privacy: { type: PrivacySchema, default: () => ({}) },
    security: {
      verifiedEmail: { type: Boolean, default: false },
      verifiedPhone: { type: Boolean, default: false },
    },
    notifications: { type: NotificationsSchema, default: () => ({}) },
    app: { type: AppSchema, default: () => ({}) },
    blockedUsers: { type: [mongoose.Schema.Types.ObjectId], default: [] },
    deviceTokens: { type: [String], default: [] }, // for FCM / web push
  },
  { timestamps: true }
);

UserSettingsSchema.index({ userId: 1 });

module.exports =  mongoose.model("UserSettings", UserSettingsSchema);
