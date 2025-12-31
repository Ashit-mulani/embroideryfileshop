import { urlValidator } from "@/utils/url";
import { Schema, model, models } from "mongoose";

const productSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    slug: {
      type: String,
      unique: true,
      lowercase: true,
      index: true,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    discount: {
      type: Number,
      min: 0,
      max: 100,
      default: 0,
    },
    categoryId: {
      type: Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },
    images: {
      type: [String],
      validate: [
        {
          validator: (v: string[]) =>
            v.every(
              (url: string) =>
                typeof url === "string" && urlValidator.validator(url),
            ),
          message: "Each image must be a valid URL.",
        },
      ],
    },
    productDetails: {
      type: String,
    },
    isActive: {
      type: Boolean,
      default: true,
      index: true,
    },
    averageRating: {
      type: Number,
      min: 0,
      max: 5,
      default: 0,
    },
    keywords: {
      type: [String],
      default: [],
    },
    objectKey: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { timestamps: true },
);

if (models.Product) {
  delete models.Product;
}

const Product = models.Product || model("Product", productSchema);

export default Product;
