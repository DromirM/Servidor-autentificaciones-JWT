import { Router } from "express";

export function createIndexRouter() {
  const indexRouter = Router();

  indexRouter.get("/", (req, res) => {
    const user = req.session?.user;

    if (!user) return res.render("index");

    return res.status(200).render("index", { username: user.username });
  });

  return indexRouter;
}
