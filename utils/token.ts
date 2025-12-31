import jwt from "jsonwebtoken";
import { ACCESS_TOKEN_AGE, REFRESH_TOKEN_AGE } from "@/lib/constant/cookies";

export const generateAccessToken = (payload: any) => {
  return jwt.sign(payload, process.env.JWT_ACCESS_TOKEN_SECRET as string, {
    expiresIn: ACCESS_TOKEN_AGE,
  });
};

export const generateRefreshToken = (payload: any) => {
  return jwt.sign(payload, process.env.JWT_REFRESH_TOKEN_SECRET as string, {
    expiresIn: REFRESH_TOKEN_AGE,
  });
};

export const verifyAccessToken = (token: string) => {
  return jwt.verify(token, process.env.JWT_ACCESS_TOKEN_SECRET as string);
};

export const verifyRefreshToken = (token: string) => {
  return jwt.verify(token, process.env.JWT_REFRESH_TOKEN_SECRET as string);
};
