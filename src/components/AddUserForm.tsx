import type { FormErrors } from "@/form.schema";
import { Button } from "@/shadcn/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shadcn/components/ui/dialog";
import { Field, FieldError, FieldGroup } from "@/shadcn/components/ui/field";
import { Input } from "@/shadcn/components/ui/input";
import { Label } from "@/shadcn/components/ui/label";

interface AddUserFormProps {
  isFormOpen: boolean;
  errors: FormErrors;
  handleSubmitClick: (e: React.SubmitEvent<HTMLFormElement>) => Promise<void>;
  handleCancelClick: () => void;
  isSubmitting: boolean;
}

export function AddUserForm({
  isFormOpen,
  errors,
  handleSubmitClick,
  handleCancelClick,
  isSubmitting,
}: AddUserFormProps) {
  return (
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
                  ? errors.location.map((ierror, i) => <p key={i}>{ierror}</p>)
                  : null}
              </FieldError>
            </Field>
            <DialogFooter>
              <Button disabled={isSubmitting}>Save</Button>
              <DialogClose asChild>
                <Button
                  onClick={handleCancelClick}
                  variant="outline"
                  disabled={isSubmitting}
                >
                  Cancel
                </Button>
              </DialogClose>
            </DialogFooter>
          </FieldGroup>
        </form>
      </DialogContent>
    </Dialog>
  );
}
