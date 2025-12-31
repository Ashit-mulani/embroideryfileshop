import { Schema, model, models } from "mongoose";

const categorySchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      index: true,
      trim: true,
    },
    parentCategoryId: {
      type: Schema.Types.ObjectId,
      ref: "Category",
      default: null,
      index: true,
    },
    image: {
      type: String,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    sortOrder: {
      type: Number,
    },
    discount: {
      type: Number,
      min: 0,
      max: 100,
    },
    seo: {
      title: String,
      description: String,
    },
  },
  {
    timestamps: true,
  },
);

if (models.Category) {
  delete models.Category;
}

const Category = models.Category || model("Category", categorySchema);

export default Category;
