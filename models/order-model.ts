import { Schema, model, models, Types, deleteModel } from "mongoose";

const orderSchema = new Schema(
  {
    userId: {
      type: Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    productIds: [
      { type: Types.ObjectId, ref: "Product", required: true, index: true },
    ],
    currency: {
      type: String,
      required: true,
    },
    subtotal: {
      type: Number,
      required: true,
    },
    discount: {
      type: Number,
      default: 0,
    },
    total: {
      type: Number,
      required: true,
    },
    paymentProvider: {
      type: String,
      enum: ["PAYPAL"],
      required: true,
      default: "PAYPAL",
    },
    paypal: {
      orderId: {
        type: String,
        index: true,
      },
      captureId: {
        type: String,
      },
      payerId: {
        type: String,
      },
    },
    transactionId: {
      type: String,
    },
    status: {
      type: String,
      enum: ["CREATED", "PENDING", "SUCCESS", "FAILED"],
      default: "CREATED",
      index: true,
    },
    isFromCart: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true },
);

if (models.Order) {
  deleteModel("Order");
}

const Order = models.Order || model("Order", orderSchema);

export default Order;
