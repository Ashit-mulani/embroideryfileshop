import { MongoServerError } from "mongodb";
import mongoose from "mongoose";

export function parseMongoError(error: any) {
  if (error instanceof MongoServerError && error.code === 11000) {
    const field = Object.keys(error.keyValue || {})[0];
    const value = error.keyValue?.[field];

    return {
      message: `${capitalize(field)} '${value}' already exists`,
      status: 409,
    };
  }

  if (error instanceof mongoose.Error.ValidationError) {
    // Only send a simple message and status as per instruction
    return {
      message: "Validation failed",
      status: 400,
    };
  }

  if (error instanceof mongoose.Error.CastError) {
    return {
      message: `Invalid ${error.path}`,
      status: 400,
    };
  }

  return false;
}

function capitalize(str: string) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}
