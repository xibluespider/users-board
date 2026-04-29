import { Button } from "@/shadcn/components/ui/button";

import {
  FileSpreadsheet as ExportIcon,
  Trash as DeleteIcon,
  Menu as MenuIcon,
  SquarePen as UpdateIcon,
  Plus as AddIcon,
} from "lucide-react";

interface FloatingActionMenuProps {
  rowsSelectedCount: number;
  isDeleting: boolean;
  handleAddClick: () => void;
  handleEditClick: () => void;
  handleDeleteClick: () => void;
  handleExportClick: () => void;
}

export function FloatingActionMenu({
  rowsSelectedCount,
  handleAddClick,
  handleEditClick,
  handleDeleteClick,
  handleExportClick,
  isDeleting,
}: FloatingActionMenuProps) {
  return (
    <div id="fab-container" className="group fixed right-6 bottom-6 z-50">
      <div
        id="fab-menu"
        className="invisible mb-3 flex scale-95 flex-col items-center space-y-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:scale-100 group-hover:opacity-100"
      >
        <Button
          onClick={handleAddClick}
          className="h-10 w-10"
          aria-label="Add user"
        >
          <AddIcon className="size-5" aria-hidden="true" />
        </Button>
        <Button
          className="h-10 w-10"
          disabled={rowsSelectedCount !== 1}
          onClick={handleEditClick}
          aria-label="Edit user"
        >
          <UpdateIcon className="size-5" aria-hidden="true" />
        </Button>
        <Button
          className="h-10 w-10"
          disabled={rowsSelectedCount === 0 || isDeleting}
          onClick={handleDeleteClick}
          aria-label="Delete users"
        >
          <DeleteIcon className="size-5" aria-hidden="true" />
        </Button>
        <Button
          className="h-10 w-10"
          disabled={rowsSelectedCount === 0}
          onClick={handleExportClick}
          aria-label="Export users"
        >
          <ExportIcon className="size-5" aria-hidden="true" />
        </Button>
      </div>

      <Button id="fab-trigger" size="icon" className="h-14 w-14">
        <MenuIcon className="size-5" />
      </Button>
    </div>
  );
}
