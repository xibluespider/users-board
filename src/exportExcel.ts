import * as xlsx from "xlsx";
import type { User } from "./types";

export function handleExportExcel(selectedUsers: User[]) {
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
}
