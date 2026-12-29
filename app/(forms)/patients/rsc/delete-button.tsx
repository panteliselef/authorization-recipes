"use client";

import { Button } from "@/components/ui/button";
import { deletePatientAction } from "./actions";
import { startTransition, useActionState } from "react";
import { ReloadIcon } from "@radix-ui/react-icons";
import { useReverification } from "@clerk/nextjs";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

function DisabledButtonWithFeedback() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button>Delete</Button>
        </TooltipTrigger>
        <TooltipContent>
          <p>You don not have permissions for this action</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}

export const DeletePatientButton = ({ name }: { name: string }) => {
  // const hasPermission = (await auth()).has({permission: 'org:patients:delete'})
  // const [deletePatient] = useReverification(deletePatientAction, {
  //   throwOnCancel: true,
  // });

  const [deletePatient] = useReverification(deletePatientAction, {
    onCancel() {
      console.log("user cancelled");
    },
    // throwOnCancel: true,
  });

  //   const deletePatient: (name: string) => Promise<{
  //     clerk_error: {
  //         type: "forbidden";
  //         reason: "reverification-mismatch";
  //         metadata: {
  //             reverification: "strict" | undefined;
  //         };
  //     };
  // } | {
  //     success: boolean;
  // }>

  // const [state, trigger, isPending] = useActionState(
  //   async (...args: Parameters<typeof deletePatient>) => {
  //     const a = await deletePatient(...args);

  //     if (!a) {
  //       return args[0];
  //     }

  //     return a;
  //   },
  //   {
  //     success: true,
  //   }
  // );

  // const [, trigger, isPending] = useActionState(deletePatient, {
  //   success: true,
  // });

  return (
    <Button
      className="bg-red-700"
      // disabled={isPending}
      // formAction={}
      onClick={async () => {
        // const fetcher = handleReverification(deletePatientAction);
        // await fetcher();
        // startTransition(() => {
        //   trigger(name);
        // });
        const a = await deletePatient(name);
        try {

          console.log("--result", a);
        } catch {
          console.log("something failed");
        }
      }}
    >
      <LoadingChildren />
    </Button>
  );
};

function LoadingChildren({ pending }: { pending?: boolean }) {
  if (pending) {
    return (
      <>
        <ReloadIcon className="mr-2 h-4 w-4 animate-spin" />
        Please wait
      </>
    );
  }

  return <>Delete</>;
}
