import { useCallback, useEffect, useMemo, useState } from "react";
import type { User } from "./types";
import { addUser, deleteUsers, editUser, getUsers } from "./api";
import { UserSchema, type FormErrors } from "./form.schema";
import z from "zod";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shadcn/components/ui/table";
import { Input } from "@/shadcn/components/ui/input";
import { Checkbox } from "@/shadcn/components/ui/checkbox";
import { toast } from "sonner";
import { FloatingActionMenu } from "./components/FloatingActionMenu";
import { UserEntryForm } from "./components/UserEntryForm";
import { handleExportExcel } from "./exportExcel";
import { Loading } from "./components/loading";
import { AppError } from "./AppError";

function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [searchText, setSearchText] = useState<string>("");
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [isFormOpen, setIsFormOpen] = useState<boolean>(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isPageLoading, setIsPageLoading] = useState<boolean>(true);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);

  const handleSubmitClick = async (e: React.SubmitEvent<HTMLFormElement>) => {
    try {
      setIsSubmitting(true);
      e.preventDefault();
      const formData = new FormData(e.currentTarget);
      const data = Object.fromEntries(formData.entries());
      const result = UserSchema.safeParse(data);

      if (!result.success) {
        const formattedErrors = z.flattenError(result.error).fieldErrors;
        setErrors(formattedErrors);
        return;
      }
      setErrors({});

      if (editingUser) {
        const updatedUser: User = await editUser(editingUser.id, result.data);
        setUsers((prev) =>
          prev.map((user) => (user.id === editingUser.id ? updatedUser : user)),
        );
        toast.success("User updated successfully");
      } else {
        const newUser: User = await addUser(result.data);
        setUsers((prev) => [...prev, newUser]);
        toast.success("User added successfully");
      }

      setIsFormOpen(false);
      setEditingUser(null);
    } catch (error: unknown) {
      if (error instanceof AppError) {
        toast(error.message);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async () => {
    try {
      setIsDeleting(true);
      await deleteUsers(selectedIds);
      const remainingUsers = users.filter((user) => !selectedIds.has(user.id));
      setUsers(remainingUsers);
    } catch (error: unknown) {
      if (error instanceof AppError) {
        toast("One or more operations failed.");
        toast(error.message);
      }
    } finally {
      setSelectedIds(new Set());
      setIsDeleting(false);
    }
  };

  const handleExportClick = () => {
    if (selectedIds.size === 0) return;
    const selectedUsers = filteredUsers
      .filter((user) => selectedIds.has(user.id))
      .sort((a, b) => a.name.localeCompare(b.name));
    handleExportExcel(selectedUsers);
  };

  const handleSelectAll = () => {
    if (selectedIds.size !== 0) {
      setSelectedIds(new Set());
      return;
    }

    const ids = new Set<string>();
    filteredUsers.forEach((user) => ids.add(user.id));
    setSelectedIds(ids);
  };

  const handleSelect = useCallback((id: string) => {
    setSelectedIds((prev) => {
      const ids = new Set(prev);
      if (ids.has(id)) {
        ids.delete(id);
      } else {
        ids.add(id);
      }
      return ids;
    });
  }, []);

  const handleAddClick = useCallback(() => {
    setEditingUser(null);
    setErrors({});
    setIsFormOpen(true);
  }, []);

  const handleRowEditClick = useCallback((user: User) => {
    setEditingUser(user);
    setErrors({});
    setIsFormOpen(true);
  }, []);

  const handleFabEditClick = () => {
    const selectedUser = users.find((user) => selectedIds.has(user.id));
    if (!selectedUser) return;
    handleRowEditClick(selectedUser);
  };

  const handleFormCancelClick = useCallback(() => {
    setIsFormOpen(false);
    setEditingUser(null);
    setErrors({});
  }, []);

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
      try {
        setIsPageLoading(true);
        const usersList = await getUsers();
        setUsers(usersList);
      } catch (error: unknown) {
        if (error instanceof AppError) {
          toast(error.message);
        }
      } finally {
        setIsPageLoading(false);
      }
    };
    appEffect();
  }, []);

  if (isPageLoading) {
    return <Loading />;
  }

  return (
    <div className="mb-10 flex h-full w-full flex-col space-y-5 p-5">
      <h1 className="w-full text-[50px]">Users</h1>
      <Input
        className="w-90"
        placeholder="Search"
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
      />
      {filteredUsers.length !== 0 ? (
        <Table className="p-20" aria-label="Users table">
          <TableHeader className="bg-blue-500">
            <TableRow>
              <TableHead>
                <Checkbox
                  aria-label="Select all users"
                  onClick={handleSelectAll}
                  checked={selectedIds.size === filteredUsers.length}
                  className="mx-2 justify-self-center border border-white"
                />
              </TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Profession</TableHead>
              <TableHead>Company</TableHead>
              <TableHead>Location</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredUsers.map((user) => (
              <TableRow
                key={user.id}
                tabIndex={0}
                onClick={() => handleSelect(user.id)}
                onDoubleClick={() => handleRowEditClick(user)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleSelect(user.id);
                  }
                }}
                className="cursor-pointer"
              >
                <TableCell>
                  <Checkbox
                    aria-label={`Select ${user.name}`}
                    className="justify-self-center"
                    checked={selectedIds.has(user.id)}
                  />
                </TableCell>
                <TableCell>{user.name}</TableCell>
                <TableCell>{user.profession}</TableCell>
                <TableCell>{user.company}</TableCell>
                <TableCell>{user.location}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      ) : null}

      <FloatingActionMenu
        rowsSelectedCount={selectedIds.size}
        isDeleting={isDeleting}
        handleAddClick={handleAddClick}
        handleEditClick={handleFabEditClick}
        handleExportClick={handleExportClick}
        handleDeleteClick={handleDelete}
      />

      <UserEntryForm
        isFormOpen={isFormOpen}
        errors={errors}
        handleCancelClick={handleFormCancelClick}
        handleSubmitClick={handleSubmitClick}
        isSubmitting={isSubmitting}
        editingUser={editingUser}
      />
    </div>
  );
}

export default App;
