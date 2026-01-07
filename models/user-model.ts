import { Schema, model, models } from "mongoose";
import { deviceSchema } from "./helpers/device-model";
import { providerSchema } from "./helpers/auth-provider-model";
import { otpSchema } from "./helpers/otp-model";

const userSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    profilePhoto: {
      type: String,
    },
    providers: {
      type: [providerSchema],
      default: [],
    },
    devices: {
      type: [deviceSchema],
      default: [],
    },
    otp: {
      type: otpSchema,
      default: null,
    },
    isAdmin: {
      type: Boolean,
    },
  },
  { timestamps: true },
);

const User = models.User || model("User", userSchema);

export default User;
