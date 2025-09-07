const {
  HTTPONLY = "true",
  SECURE = "true",
  SAMESITE = "strict",
  ACCESS_TOKEN_EXPIRATION = 15 * 60 * 1000,
  REFRESH_TOKEN_EXPIRATION = 7 * 30.417 * 24 * 60 * 60 * 1000,
} = process.env;

export const cookieJwtConfig = {
  httpOnly: HTTPONLY === "true",
  secure: SECURE === "true", // True only in production
  sameSite: SAMESITE,
  access_token_expiration: parseInt(ACCESS_TOKEN_EXPIRATION, 10),
  refresh_token_expiration: parseInt(REFRESH_TOKEN_EXPIRATION, 10),
};
