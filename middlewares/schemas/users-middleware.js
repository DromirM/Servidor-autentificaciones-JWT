import z from "zod/v4";
import { ValidationError } from "../../errors.js";

// Esquemas:
const userSchema = z.object({
  username: z
    .string({
      error: "The username must be a string.",
    })
    .min(3, {
      error: "The username must contain a minimum of 3 characters.",
    })
    .max(50, {
      error: "The username must contain a maximum of 50 characters.",
    }),
  password: z
    .string({
      error: "The password must be a string.",
    })
    .min(6, {
      error: "The password must contain a minimum of 6 characters.",
    })
    .max(50, {
      error: "The password must contain a maximum of 50 characters.",
    }),
});

export function validateUserInput(req, res, next) {
  const result = userSchema.safeParse(req.body);

  if (!result.success) {
    const { message } = result.error.issues[0];
    throw new ValidationError(message, 400);
  }

  req.body = result.data;
  next();
}
