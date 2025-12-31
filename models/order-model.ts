import { Schema, model, models, Types } from "mongoose";
import { itemSchema } from "./helpers/iteam-model";
import { pricingSchema } from "./helpers/pricing-model";
import { paymentSchema } from "./helpers/payment-model";

const orderSchema = new Schema(
  {
    userId: {
      type: Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    items: {
      type: [itemSchema],
      required: true,
    },
    pricing: {
      type: pricingSchema,
      required: true,
    },
    payment: {
      type: paymentSchema,
      required: true,
    },
    status: {
      type: String,
      enum: ["CREATED", "PROCESSING", "SUCCESS", "FAILED"],
      default: "CREATED",
      index: true,
    },
    source: {
      type: {
        type: String,
        enum: ["CART", "BUY_NOW"],
        required: true,
      },
      cartId: {
        type: Types.ObjectId,
        ref: "Cart",
      },
    },
  },
  { timestamps: true }
);

const Order = models.Order || model("Order", orderSchema);

export default Order;
