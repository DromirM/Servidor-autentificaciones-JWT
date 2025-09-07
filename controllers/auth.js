import { cookieJwtConfig } from "../config/cookieJwtConfig.js";

// TODO: En el futuro al usar Typescript, recordar usar interfaces.
// Ademas de esto ultimo, recordar crear distintas interfaces para los distintos tipos de usuario e omitir informacion.
export class AuthController {
  constructor({ authModel, jwtService }) {
    this.authModel = authModel;
    this.jwtService = jwtService;
  }

  create = async (req, res, next) => {
    const { username, password } = req.body;
    try {
      const result = await this.authModel.create({ username, password });
      return res.status(201).json(result);
    } catch (err) {
      return next(err);
    }
  };

  login = async (req, res, next) => {
    const { username, password } = req.body;
    try {
      const {
        id,
        username: userName,
        message,
      } = await this.authModel.login({
        username,
        password,
      });

      const accessToken = this.jwtService.generateAccessToken({
        id,
        username: userName,
      });

      const refreshToken = this.jwtService.generateRefreshToken({
        username: userName,
      });

      const {
        httpOnly,
        secure,
        sameSite,
        access_token_expiration,
        refresh_token_expiration,
      } = cookieJwtConfig;

      res.cookie("access_token", accessToken, {
        httpOnly,
        secure,
        sameSite,
        maxAge: access_token_expiration,
      });

      res.cookie("refresh_token", refreshToken, {
        httpOnly,
        secure,
        sameSite,
        maxAge: refresh_token_expiration,
      });

      return res.status(200).json(message);
    } catch (err) {
      return next(err);
    }
  };

  logout = (req, res) => {
    return res
      .clearCookie("access_token")
      .clearCookie("refresh_token")
      .status(200)
      .json({ message: "Logout successfully." });
  };

  protected = (req, res) => {
    const user = req.session?.user;
    try {
      if (!user) return res.status(403).send("Access not authorized");

      return res.render("protected", { username: user.username });
    } catch (err) {
      return next(err);
    }
  };
}
