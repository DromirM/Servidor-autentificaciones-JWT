import { Router } from "express";
import { AuthController } from "../controllers/auth.js";
import { hashPassword } from "../middlewares/bcrypt/hashPassword-middleware.js";
import { validateUserInput } from "../middlewares/schemas/users-middleware.js";

export function createAuthRouter({ authModel, jwtService }) {
  const authRouter = Router();
  const authController = new AuthController({ authModel, jwtService });

  // Endpoints
  authRouter.post("/login", validateUserInput, authController.login);
  authRouter.post(
    "/register",
    validateUserInput,
    hashPassword,
    authController.create
  );
  authRouter.post("/logout", authController.logout);
  authRouter.get("/protected", authController.protected);

  return authRouter;
}
