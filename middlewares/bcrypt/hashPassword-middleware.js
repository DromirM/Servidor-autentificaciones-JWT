import bcrypt from "bcrypt";

const { SALT_ROUNDS } = process.env;

export async function hashPassword(req, res, next) {
  const { password } = req.body;
  req.body.password = await bcrypt.hash(password, parseInt(SALT_ROUNDS));
  next();
}
