// TODO: Usar ZOD para validar las variables de entorno.
const { PORT = 3000, NODE_ENV = "development" } = process.env;

export const serverConfig = {
  port: parseInt(PORT, 10),
  env: NODE_ENV === "production",
};
