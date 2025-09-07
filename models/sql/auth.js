import sql from "mssql";
import bcrypt from "bcrypt";
import { ValidationError } from "../../errors.js";

export class AuthModel {
  constructor({ pool }) {
    this.pool = pool;
  }

  create = async ({ username, password }) => {
    const resultQuery = await this.pool
      .request()
      .input("username", sql.VarChar(50), username.toLowerCase())
      .input("password", sql.VarChar(255), password)
      .execute("createNewUser");

    const { id, errorNumber } = resultQuery.recordset[0];

    if (errorNumber === 409) {
      throw new ValidationError("The username already exists.", 409);
    }

    const result = {
      message: "The user was registered successfully.",
      id,
    };

    return result;
  };

  login = async ({ username, password }) => {
    const data = await this.authenticate({ username, password });

    const { id, username: userName } = data;

    const result = {
      message: "The user was identified successfully.",
      id,
      username: userName,
    };

    return result;
  };

  logout = async () => {};

  protected = async (username) => {
    // TODO: if sesion de usuario.
    return username;
    // TODO: else 401...
  };

  // Metodo de autentificacion de usuario.
  authenticate = async ({ username, password }) => {
    const resultQuery = await this.pool
      .request()
      .input("username", sql.VarChar(50), username.toLowerCase())
      .query(
        "SELECT id, username, password FROM users WHERE LOWER(username) = @username;"
      );

    const data = resultQuery.recordset[0];

    if (!data) {
      throw new ValidationError("The username does not exists.", 404);
    }

    const isValid = await bcrypt.compare(password, data.password);

    if (!isValid) {
      throw new ValidationError("The password is not correct.", 401);
    }

    return data;
  };
}
