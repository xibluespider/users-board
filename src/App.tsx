import { useEffect, useState } from "react";
import type { User } from "./types";
import { getUsers } from "./api";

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
      <pre>{JSON.stringify(users, null, 2)}</pre>
    </div>
  );
}

export default App;
