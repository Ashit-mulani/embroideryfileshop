import { Schema } from "mongoose";

export const providerSchema = new Schema(
  {
    type: {
      type: String,
      enum: ["email", "google", "facebook", "apple", "github"],
      required: true,
      default: "email",
    },
    providerId: {
      type: String,
      trim: true,
    },
    lastUsed: {
      type: Date,
      default: Date.now,
    },
  },
  { _id: false }
);
