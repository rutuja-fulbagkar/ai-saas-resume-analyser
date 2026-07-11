import mongoose from "mongoose";

const subscriptionSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    plan: {
      type: String,
      enum: ["free", "pro", "premium"],
      default: "free",
    },  

    status: {
      type: String,
      enum: ["active", "expired", "cancelled"],
      default: "active",
    },

    monthlyLimit: {
      type: Number,
      default: 2,
    },

    usedThisMonth: {
      type: Number,
      default: 0,
    },

    expiresAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Subscription", subscriptionSchema);