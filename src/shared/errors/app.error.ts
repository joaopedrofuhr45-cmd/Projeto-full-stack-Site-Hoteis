export abstract class AppError extends Error {
  abstract readonly statusCode: number;

  constructor(message: string) {
    super(message);
    this.name = this.constructor.name;
    // Necessário para instanceof funcionar corretamente com herança em TS/Node
    Object.setPrototypeOf(this, new.target.prototype);
  }
}
