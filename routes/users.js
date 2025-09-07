import { Router } from "express";

export function createUsersRouter() {
  const usersRouter = Router();

  usersRouter.get("/", (req, res) => {});

  usersRouter.get("/:id", (req, res) => {});

  usersRouter.post("/", (req, res) => {});

  usersRouter.put("/:id", (req, res) => {});

  usersRouter.delete("/:id", (req, res) => {});

  return usersRouter;
}
