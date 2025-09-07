// Alternativa.
/*
const createErrorFactory = function (name) {
  return class BusinessError extends Error {
    constructor(message) {
      // Paso el mensaje al constructor de Error.
      super(message);
      this.name = name;
    }
  };
};
const coonectionError = createErrorFactory("ConnectionError");
*/

export class ConnectionError extends Error {
  constructor(message, status) {
    // Paso el mensaje al constructor de Error.
    super(message);
    this.name = "ConnectionError";
    this.status = status;
  }
}

export class ValidationError extends Error {
  constructor(message, status) {
    super(message);
    this.name = "ValidationError";
    this.status = status;
  }
}

export class JWTError extends Error {
  constructor(message, status) {
    super(message);
    this.name = "JWTError";
    this.status = status;
  }
}
