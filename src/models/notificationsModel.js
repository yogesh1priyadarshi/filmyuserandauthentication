// models/notificationModel.js
const notificationSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", index: true },
    type: {
      type: String,
      enum: [
        "replyToMyComment",
        "likeMyReview",
        "newFollower",
        "siteAnnouncements",
      ],
      required: true,
    },
    title: { type: String, required: true },
    body: { type: String, required: true },
    data: { type: Object }, // e.g., {commentId, reviewId, actorId}
    channel: {
      type: String,
      enum: ["inApp", "email", "push"],
      default: "inApp",
    },
    readAt: { type: Date, default: null },
  },
  { timestamps: true }
);

notificationSchema.index({ user: 1, createdAt: -1 });
module.exports = mongoose.model("Notification", notificationSchema);
