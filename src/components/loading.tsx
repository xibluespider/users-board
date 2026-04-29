import { Loader2 as LoadingIcon } from "lucide-react";

export function Loading() {
  return (
    <div
      className="z-10 flex h-screen w-screen grow items-center justify-center rounded-lg border"
      role="status"
      aria-live="polite"
    >
      <LoadingIcon className="animate-spin" size={40} aria-hidden="true" />
      <span className="sr-only">Loading users...</span>
    </div>
  );
}
