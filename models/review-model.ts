import { Schema, model, models } from "mongoose";

const reviewSchema = new Schema(
  {
    productId: {
      type: Schema.Types.ObjectId,
      required: true,
      ref: "Product",
      index: true,
    },
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    rating: {
      type: Number,
      min: 1,
      max: 5,
      required: true,
    },
    text: {
      type: String,
      maxlength: 200,
      trim: true,
    },
  },
  { timestamps: true }
);

const Review = models.Review || model("Review", reviewSchema);

export default Review;
