import { Schema, model, models, Types, deleteModel } from "mongoose";

const cartSchema = new Schema(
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

const Cart = models.Cart || model("Cart", cartSchema);

export default Cart;
