import { Schema, model, models, Types } from "mongoose";

const layoutSchema = new Schema(
  {
    banner: {
      type: String,
    },
    categoriesIds: [
      {
        type: Schema.Types.ObjectId,
        ref: "Category",
      },
    ],
    productsIds: [
      {
        type: Schema.Types.ObjectId,
        ref: "Product",
      },
    ],
  },
  { timestamps: true },
);

const Layout = models.Layout || model("Layout", layoutSchema);

export default Layout;
