"use server";

import { waitFor } from "@/lib/server";
import { APIKey, storeApiKey } from "@/lib/db/stripe";
// import { defineProtectParams, protect } from "@clerk/nextjs";

import { __experimental_protectAction as protectAction } from "@clerk/nextjs/server";

// const withAssurance = defineProtectParams({
//   assurance: {
//     level: "L2.secondFactor",
//     maxAge: "A0.1min",
//   },
// });

export const createNewApiKey = protectAction()
  // .with({ reverification: "strict" })
  .with({
    reverification: {
      level: "secondFactor",
      afterMinutes: 1,
    },
  })
  .action(async () => {
    await waitFor();
    return storeApiKey();
  });

export const readApiKey = protectAction()
  .with({ reverification: "strict" })
  .action(async (_, prevState: APIKey) => {
    await waitFor();

    return {
      ...prevState,
      value: "1212131" + prevState.value,
    };
  });
