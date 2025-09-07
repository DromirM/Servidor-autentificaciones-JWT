import sql from "mssql";
import { config } from "../config/dbConfig.js";

let pool;
try {
  const appPool = new sql.ConnectionPool(config);
  pool = await appPool.connect();
} catch (error) {
  console.error(
    "Se ha producido un error al conectarse a la base de datos:",
    error.message
  );
  process.exit(1);
}

export { pool };
