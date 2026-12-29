"use server";

import { removePatient } from "@/lib/db/patients";
import { waitFor } from "@/lib/server";
import { reverificationError, auth } from "@clerk/nextjs/server";

// export const deletePatientAction = protectAction()
//   // .with({
//   //   permission: "org:patients:delete",
//   // })
//   // .with({
//   //   reverification: "strict",
//   // })
//   // .protect({
//   //   assurance: {
//   //     maxAge: "A0.1min",
//   //     level: "L2.secondFactor",
//   //   },
//   // })
//   .with({
//     reverification: {
//       level: "secondFactor",
//       afterMinutes: 1,
//     },
//   })
//   .action(async (auth, prevState: { sucess: boolean }, name: string) => {
//     await waitFor();
//     removePatient(name, auth.orgId);
//     return { sucess: true };
//   });

export const deletePatientAction = async (name: string) => {
  const { orgId, has } = await auth();

  const config = {
    level: "second_factor",
    afterMinutes: 1,
  } as const;

  if (!has({ reverification: config })) {
    return {
      clerk_error: {
        type: "forbidden",
        reason: "reverification-error",
      },
    };
    // return reverificationError();
  }

  await waitFor();
  removePatient(name, orgId!);

  return { success: true };
};
