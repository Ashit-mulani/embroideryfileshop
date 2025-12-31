import { Schema } from "mongoose";

export const otpSchema = new Schema(
  {
    code: {
      type: String,
    },
    expiry: {
      type: Date,
    },
  },
  { _id: false } // important
);
