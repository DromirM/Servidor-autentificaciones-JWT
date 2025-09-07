// Desestructuracion con alias y valores por defecto.
const {
  USER: user,
  PASSWORD: password,
  SERVERNAME: server,
  DATABASE: database,
  ENCRYPT: encrypt = "true",
  TRUSTSERVERCERTIFICATE: trustServerCertificate = "false",
  ENABLEARITHABORT: enableArithAbort = true,
} = process.env;

export const config = {
  user,
  password,
  server,
  database,
  options: {
    encrypt: encrypt === "true", // Solo en desarrrollo.
    trustServerCertificate: trustServerCertificate === "true", // Solo en desarrollo.
    enableArithAbort: enableArithAbort === "true", // Permite ver errores de desbordamiento aritmetico o similares.
  },
};
