import { AppError } from "./AppError";
import type { UserPayloadSchema } from "./form.schema";
import type { User } from "./types";

const apiUrl = import.meta.env.VITE_API_URL;
export async function getUsers(): Promise<User[]> {
  try {
    const response = await fetch(apiUrl);
    if (!response.ok) {
      throw new AppError("Server Side Issue. Try again later.");
    }
    const usersList = await response.json();
    return usersList;
  } catch (error) {
    if (error instanceof AppError) throw error;
    throw new AppError("Something went wrong. Try again later.");
  }
}

export async function deleteUsers(ids: Set<string>) {
  try {
    for (const id of ids) {
      const response = await fetch(`${apiUrl}/${id}`, { method: "DELETE" });
      if (!response.ok) {
        throw new AppError("Server Side Issue. Try again later.");
      }
    }
  } catch (error) {
    if (error instanceof AppError) throw error;
    throw new AppError("Something went wrong. Try again later.");
  }
}

export async function addUser(payload: UserPayloadSchema): Promise<User> {
  try {
    const response = await fetch(apiUrl, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!response.ok) {
      throw new AppError("Server Side Issue. Try again later.");
    }
    const newUser = await response.json();
    return newUser;
  } catch (error) {
    if (error instanceof AppError) throw error;
    throw new AppError("Something went wrong. Try again later.");
  }
}

export async function editUser(
  id: string,
  payload: UserPayloadSchema,
): Promise<User> {
  try {
    const response = await fetch(`${apiUrl}/${id}`, {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!response.ok) {
      throw new AppError("Server Side Issue. Try again later.");
    }
    const updatedUser = await response.json();
    return updatedUser;
  } catch (error) {
    if (error instanceof AppError) throw error;
    throw new AppError("Something went wrong. Try again later.");
  }
}
