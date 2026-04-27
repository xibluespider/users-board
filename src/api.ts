import type { User } from "./types";

const apiUrl = import.meta.env.VITE_API_URL;
export async function getUsers(): Promise<User[]> {
  const response = await fetch(apiUrl);
  const usersList = await response.json();
  return usersList;
}
