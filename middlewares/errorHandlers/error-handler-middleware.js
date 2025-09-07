import { ValidationError, JWTError } from "../../errors.js";

export function errorHandler(err, req, res, next) {
  if (err instanceof ValidationError) {
    return res.status(err.status).json({ message: err.message });
  }

  if (err instanceof JWTError) {
    return res
      .clearCookie("access_token")
      .clearCookie("refresh_token")
      .redirect("/");
  }

  // TODO: usar alguna biblioteca para loggear la traza de los errores.
  console.error(err);
  return res.status(500).json({ message: "Internal server error." });
}
