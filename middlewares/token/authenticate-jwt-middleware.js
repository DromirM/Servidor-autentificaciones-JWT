import { cookieJwtConfig } from "../../config/cookieJwtConfig.js";

// Funcion de orden superior.
export function authenticateTokens({ jwtService }) {
  // Middleware
  return (req, res, next) => {
    const accessToken = req.cookies?.access_token;
    const refreshToken = req.cookies?.refresh_token;
    req.session = { user: null };
    if (!accessToken && !refreshToken) {
      return next();
    }

    try {
      if (accessToken) {
        const decodedToken = jwtService.verifyAccessToken(accessToken);
        req.session.user = decodedToken;
        return next();
      }

      if (refreshToken) {
        const decodedToken = jwtService.verifyRefreshToken(refreshToken);
        const newAccessToken = jwtService.generateAccessToken({
          username: decodedToken.username,
        });

        /*
        const newRefreshToken = jwtService.generateRefreshToken({
          username: decodedToken.username,
        });
        */

        const { httpOnly, secure, sameSite, access_token_expiration } =
          cookieJwtConfig;

        res.cookie("access_token", newAccessToken, {
          httpOnly,
          secure,
          sameSite,
          maxAge: access_token_expiration,
        });

        /*
        res.cookie("refresh_token", newRefreshToken, {
          httpOnly,
          secure,
          sameSite,
          maxAge: refresh_token_expiration, // La cookie tiene un tiempo valido de 7 dias.
        });
        */

        req.session.user = decodedToken;

        return next();
      }
    } catch (err) {
      return next(err);
    }
  };
}
