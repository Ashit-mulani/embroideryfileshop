import { Schema } from "mongoose";

export const deviceSchema = new Schema(
  {
    deviceType: String,
    os: String,
    browser: String,
    ipAddress: String,
    location: {},
  },
  { _id: false }
);
