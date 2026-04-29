export class AppError extends Error {
  public readonly name: string;

  constructor(
    message: string = "Something went wrong. Try again later",
    name: string = "AppError",
  ) {
    super(message);
    this.name = name;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}
