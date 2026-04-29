import { useEffect, useMemo, useState } from "react";
import type { User } from "./types";
import { addUser, deleteUsers, getUsers } from "./api";
import * as xlsx from "xlsx";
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
import { Input } from "./shadcn/components/ui/input";
import { Checkbox } from "./shadcn/components/ui/checkbox";
import { Button } from "./shadcn/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shadcn/components/ui/dialog";
import { Field, FieldError, FieldGroup } from "./shadcn/components/ui/field";
import { Label } from "./shadcn/components/ui/label";
import {
  FileSpreadsheet as ExportIcon,
  Trash as DeleteIcon,
  Menu as MenuIcon,
  SquarePen as UpdateIcon,
  Plus as AddIcon,
} from "lucide-react";

function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [searchText, setSearchText] = useState<string>("");
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [isFormOpen, setIsFormOpen] = useState<boolean>(false);
  const [errors, setErrors] = useState<FormErrors>({});

  const handleSubmitClick = async (e: React.SubmitEvent<HTMLFormElement>) => {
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

    const newUser: User = await addUser(result.data);
    setUsers((prev) => [...prev, newUser]);
    setIsFormOpen((prev) => !prev);
  };

  const handleDelete = async () => {
    await deleteUsers(selectedIds);
    const remainingUsers = users.filter((user) => !selectedIds.has(user.id));
    setSelectedIds(new Set());
    setUsers(remainingUsers);
  };

  const handleExportExcel = () => {
    if (selectedIds.size === 0) return;
    const selectedUsers = users
      .filter((user) => selectedIds.has(user.id))
      .sort((a, b) => a.name.localeCompare(b.name));
    const excelData = selectedUsers.map((user) => ({
      Name: user.name,
      Profession: user.profession,
      Company: user.company,
      Location: user.location,
    }));
    const worksheet = xlsx.utils.json_to_sheet(excelData);
    const workbook = xlsx.utils.book_new();
    xlsx.utils.book_append_sheet(workbook, worksheet, "worksheet");
    xlsx.writeFile(workbook, "workbook.xlsx");
  };

  const handleSelectAll = () => {
    if (selectedIds.size !== 0) {
      setSelectedIds(new Set());
      return;
    }

    const ids = new Set<string>();
    users.forEach((user) => ids.add(user.id));
    setSelectedIds(ids);
  };

  const handleSelect = (id: string) => {
    setSelectedIds((prev) => {
      const ids = new Set(prev);
      if (ids.has(id)) {
        ids.delete(id);
      } else {
        ids.add(id);
      }
      return ids;
    });
  };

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
    <div className="mb-10 flex h-full w-full flex-col space-y-5 p-5">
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
              <TableHead>
                <Checkbox
                  onClick={handleSelectAll}
                  checked={selectedIds.size === users.length}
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
              <TableRow key={user.id} onClick={() => handleSelect(user.id)}>
                <TableCell>
                  <Checkbox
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

      <div id="fab-container" className="group fixed right-6 bottom-6 z-50">
        <div
          id="fab-menu"
          className="invisible mb-3 flex scale-95 flex-col items-center space-y-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:scale-100 group-hover:opacity-100"
        >
          <Button
            onClick={() => setIsFormOpen((prev) => !prev)}
            className="h-10 w-10"
          >
            <AddIcon className="size-5" />
          </Button>
          <Button className="h-10 w-10">
            <UpdateIcon className="size-5" />
          </Button>
          <Button
            className="h-10 w-10"
            disabled={selectedIds.size === 0}
            onClick={handleDelete}
          >
            <DeleteIcon className="size-5" />
          </Button>
          <Button
            className="h-10 w-10"
            disabled={selectedIds.size === 0}
            onClick={handleExportExcel}
          >
            <ExportIcon className="size-5" />
          </Button>
        </div>

        <Button id="fab-trigger" size="icon" className="h-14 w-14">
          <MenuIcon className="size-5" />
        </Button>
      </div>

      <Dialog open={isFormOpen}>
        <DialogContent
          className="min-w-100"
          showCloseButton={false}
          aria-describedby={undefined}
        >
          <DialogHeader>
            <DialogTitle>Add User</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmitClick}>
            <FieldGroup>
              <Field>
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  name="name"
                  autoComplete="off"
                  autoCorrect="off"
                  required
                />
              </Field>
              <FieldError>
                {errors?.name
                  ? errors.name.map((ierror, i) => <p key={i}>{ierror}</p>)
                  : null}
              </FieldError>
              <Field>
                <Label htmlFor="profession">Profession</Label>
                <Input
                  id="profession"
                  name="profession"
                  autoComplete="off"
                  autoCorrect="off"
                  required
                />
                <FieldError>
                  {errors?.profession
                    ? errors.profession.map((ierror, i) => (
                        <p key={i}>{ierror}</p>
                      ))
                    : null}
                </FieldError>
              </Field>
              <Field>
                <Label htmlFor="company">Company</Label>
                <Input
                  id="company"
                  name="company"
                  autoComplete="off"
                  autoCorrect="off"
                  required
                />
                <FieldError>
                  {errors?.company
                    ? errors.company.map((ierror, i) => <p key={i}>{ierror}</p>)
                    : null}
                </FieldError>
              </Field>
              <Field>
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  name="location"
                  autoComplete="off"
                  autoCorrect="off"
                />
                <FieldError>
                  {errors?.location
                    ? errors.location.map((ierror, i) => (
                        <p key={i}>{ierror}</p>
                      ))
                    : null}
                </FieldError>
              </Field>
              <DialogFooter>
                <Button>Save</Button>
                <DialogClose asChild>
                  <Button
                    onClick={() => setIsFormOpen((prev) => !prev)}
                    variant="outline"
                  >
                    Cancel
                  </Button>
                </DialogClose>
              </DialogFooter>
            </FieldGroup>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default App;
