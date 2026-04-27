import { useEffect, useState } from "react";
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

function App() {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    const appEffect = async () => {
      const usersList = await getUsers();
      setUsers(usersList);
    };
    appEffect();
  }, []);

  return (
    <div className="flex h-full w-full flex-col items-center justify-center p-5">
      <h1 className="w-full text-[50px]">Users</h1>
      {users.length !== 0 ? (
        <Table className="p-20">
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Profession</TableHead>
              <TableHead>Company</TableHead>
              <TableHead>Location</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((user) => (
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
