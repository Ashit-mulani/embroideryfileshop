import { Schema, model, models, Types } from "mongoose";
import { itemSchema } from "./helpers/iteam-model";

const cartSchema = new Schema(
  {
    userId: {
      type: Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
      index: true,
    },
    items: {
      type: [itemSchema],
      default: [],
    },
  },
  { timestamps: true }
);

const Cart = models.Cart || model("Cart", cartSchema);

export default Cart;
