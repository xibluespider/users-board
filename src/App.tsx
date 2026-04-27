import { useEffect, useMemo, useState } from "react";
import type { User } from "./types";
import { getUsers } from "./api";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shadcn/components/ui/table";
import { Input } from "./shadcn/components/ui/input";

function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [searchText, setSearchText] = useState<string>("");

  const filteredUsers = useMemo(() => {
    if (!searchText) return users;

    const lowerSearchText = searchText.toLowerCase();
    return users.filter(
      (user) =>
        user.name.toLowerCase().includes(lowerSearchText) ||
        user.profession.toLowerCase().includes(lowerSearchText) ||
        user.company.toLowerCase().includes(lowerSearchText) ||
        user.location.toLowerCase().includes(lowerSearchText),
    );
  }, [searchText, users]);

  useEffect(() => {
    const appEffect = async () => {
      const usersList = await getUsers();
      setUsers(usersList);
    };
    appEffect();
  }, []);

  return (
    <div className="flex h-full w-full flex-col space-y-5 p-5">
      <h1 className="w-full text-[50px]">Users</h1>
      <Input
        className="w-90"
        placeholder="Search"
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
      />
      {filteredUsers.length !== 0 ? (
        <Table className="p-20">
          <TableHeader className="bg-blue-500">
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Profession</TableHead>
              <TableHead>Company</TableHead>
              <TableHead>Location</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredUsers.map((user) => (
              <TableRow key={user.id}>
                <TableCell>{user.name}</TableCell>
                <TableCell>{user.profession}</TableCell>
                <TableCell>{user.company}</TableCell>
                <TableCell>{user.location}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      ) : null}
    </div>
  );
}

export default App;
