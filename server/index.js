import express from "express";
import logger from "morgan";
import { serverConfig } from "../config/serverConfig.js";
import { createIndexRouter } from "../routes/index.js";
import { createUsersRouter } from "../routes/users.js";
import { createAuthRouter } from "../routes/auth.js";
import { errorHandler } from "../middlewares/errorHandlers/error-handler-middleware.js";
import { authenticateTokens } from "../middlewares/token/authenticate-jwt-middleware.js";
import cookieParser from "cookie-parser";

export function createApp({ authModel, jwtService }) {
  const app = express();
  const { port } = serverConfig;

  // Header "x-powered-by: Express" disabled.
  app.disable("x-powered-by");

  app.set("view engine", "ejs");

  // Middlewares
  app
    .use(express.json())
    .use(cookieParser())
    .use(logger("dev"))
    .use(authenticateTokens({ jwtService }));

  // Mount points
  app
    .use("/users", createUsersRouter())
    .use("/auth", createAuthRouter({ authModel, jwtService }))
    .use("/", createIndexRouter());

  // Main error_handler.
  app.use(errorHandler);

  app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
  });
}
