import type { UserPayloadSchema } from "./form.schema";
import type { User } from "./types";

const apiUrl = import.meta.env.VITE_API_URL;
export async function getUsers(): Promise<User[]> {
  const response = await fetch(apiUrl);
  const usersList = await response.json();
  return usersList;
}

export async function deleteUsers(ids: Set<string>) {
  for (const id of ids) {
    await fetch(`${apiUrl}/${id}`, { method: "DELETE" });
  }
}

export async function addUser(payload: UserPayloadSchema): Promise<User> {
  const response = await fetch(apiUrl, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload),
  });
  const newUser = await response.json();
  return newUser;
}
