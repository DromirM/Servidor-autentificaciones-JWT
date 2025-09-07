import "dotenv/config";
import { createApp } from "./server/index.js";
import { AuthModel } from "./models/sql/auth.js";
import { JwtService } from "./services/jwtService.js";
import { pool } from "./database/sqlServer.js";

const jwtService = new JwtService();
const authModel = new AuthModel({ pool });

createApp({ authModel, jwtService });
