import jwt from "jsonwebtoken";
import { JWTError } from "../errors.js";
import {
  JWT_SECRET,
  JWT_EXPIRATION,
  JWT_REFRESH_SECRET,
  JWT_REFRESH_EXPIRATION,
} from "../config/jwtConfig.js";

export class JwtService {
  constructor() {}

  generateAccessToken = (payload) => {
    return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRATION });
  };

  generateRefreshToken = (payload) => {
    return jwt.sign(payload, JWT_REFRESH_SECRET, {
      expiresIn: JWT_REFRESH_EXPIRATION,
    });
  };

  verifyAccessToken = (token) => {
    try {
      return jwt.verify(token, JWT_SECRET);
    } catch (err) {
      throw new JWTError("Unauthorized access.", 401);
    }
  };

  verifyRefreshToken = (token) => {
    try {
      return jwt.verify(token, JWT_REFRESH_SECRET);
    } catch (err) {
      throw new JWTError("Invalid refresh token.", 401);
    }
  };
}
