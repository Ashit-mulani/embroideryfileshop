import { urlValidator } from "@/utils/url";
import { Schema } from "mongoose";

export const descriptionSchema = new Schema(
  {
    title: {
      type: String,
      trim: true,
      maxlength: 50,
    },
    image: {
      type: String,
      trim: true,
      validate: urlValidator,
    },
    description: {
      type: String,
      required: true,
      trim: true,
      maxlength: 200,
    },
  },
  { _id: false }
);
