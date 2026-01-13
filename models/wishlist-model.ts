import { Schema, model, models, Types, deleteModel } from "mongoose";

const wishListSchema = new Schema(
  {
    userId: {
      type: Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
      index: true,
    },
    productIds: [
      {
        type: Types.ObjectId,
        ref: "Product",
        required: true,
      },
    ],
  },
  { timestamps: true },
);

if (models.WishList) {
  deleteModel("WishList");
}

const WishList = model("WishList", wishListSchema);

export default WishList;
