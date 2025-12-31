import { Schema } from "mongoose";
import { descriptionSchema } from "./description-model";

export const descriptionTabSchema = new Schema(
  {
    generalInformation: {
      type: Map,
      of: {
        type: String,
        maxlength: 100,
        trim: true,
      },
      default: {},
    },
    description: {
      type: [descriptionSchema],
      default: [],
      validate: {
        validator: (
          v: { title?: string; image?: string; content?: string }[]
        ) => v.length <= 5,
        message: "Description can have a maximum of 5 sections.",
      },
    },
    mainFeature: {
      type: [String],
      default: [],
      validate: [
        {
          validator: (v: string[]) => v.length <= 10,
          message: "Main feature can have a maximum of 10 sections.",
        },
        {
          validator: (v: string[]) =>
            v.every((s: string) => typeof s === "string" && s.length <= 50),
          message: "Each main feature must be a string and <= 50 characters.",
        },
      ],
    },
  },
  { _id: false }
);
