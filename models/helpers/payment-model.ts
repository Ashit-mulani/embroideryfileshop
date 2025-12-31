import { Schema } from "mongoose";

export const paymentSchema = new Schema(
  {
    provider: {
      type: String,
    },
    transactionId: {
      type: String,
    },
    status: {
      type: String,
      enum: ["PENDING", "SUCCESS", "FAILED"],
      default: "PENDING",
      index: true,
    },
  },
  { _id: false }
);
