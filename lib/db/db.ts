import logger from "@/utils/logger";
import mongoose from "mongoose";

const dbUrl = process.env.DB_URL as string;

type MongooseCache = {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
};

declare global {
  var mongoose: MongooseCache | undefined;
}
let cached: MongooseCache | undefined = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

export async function db() {
  if (cached!.conn) {
    return cached!.conn;
  }
  if (!cached!.promise) {
    if (!dbUrl) {
      logger.fatal("DB_URL missing. Shutting down.");
      process.exit(1);
    }
    cached!.promise = mongoose.connect(dbUrl, {
      bufferCommands: false,
    });
  }

  try {
    cached!.conn = await cached!.promise;
    return cached!.conn;
  } catch (error) {
    console.log(error);
    logger.fatal({ error }, "DB connection failed. Shutting down.");
    process.exit(1);
  }
}
