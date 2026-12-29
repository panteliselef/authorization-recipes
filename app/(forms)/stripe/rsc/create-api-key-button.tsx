"use client";

import { useTransition } from "react";

import { Button } from "@/components/ui/button";
import { __experimental_useReverification as useReverification } from "@clerk/clerk-react";
import { toast } from "sonner";
import { createNewApiKey } from "../actions";

export function CreateAPIKeyButton() {
  const { handleReverification } = useReverification();
  const [pending, startTransition] = useTransition();
  return (
    <Button
      // disabled={pending}
      onClick={async () => {
        startTransition(async () => {
          /**
           * TODO: Do i need to fix these types, detect says it returns only the original type and removes the Clerk error. Is this realistic ?
           */
          const run = handleReverification(() => createNewApiKey());
          const key = await run();

          if ("clerk_error" in key) {
            toast.error("Cancelled");
          } else {
            toast.success("New key created");
          }
        });
      }}
    >
      Create Key {pending && `(Loading...)`}
    </Button>
  );
}
