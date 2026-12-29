import { __experimental_protectComponent as protectComponent } from "@clerk/nextjs";
import React, { PropsWithChildren } from "react";

import { Toaster } from "sonner";
import { CreateAPIKeyButton } from "./create-api-key-button";

import { waitFor } from "@/lib/server";
import {
  APIKey,
  retrieveAllApiKeys,
  safeRetrieveAllApiKeys,
} from "@/lib/db/stripe";

import { APIKEYTableEntry } from "./list-item";

async function fetchApiKeys({ hideSufix = true }: { hideSufix: boolean }) {
  await waitFor();
  return hideSufix ? safeRetrieveAllApiKeys() : retrieveAllApiKeys();
}

const APIKeysTableShell = (props: { apiKeys: APIKey[] }) => {
  const { apiKeys } = props;

  return (
    <>
      <h1>Stripe API Keys:</h1>

      <ul>
        {apiKeys?.map((k) => (
          <APIKEYTableEntry apiKey={k} key={k.id} />
        ))}
      </ul>
    </>
  );
};

const APIKeysPage = () => {
  return (
    <>
      <Toaster richColors />
      <APIKeysTable>
        <CreateAPIKeyButton />
      </APIKeysTable>
    </>
  );
};

/**
 * Fetch both in fallback and in component
 */
const APIKeysTable = protectComponent({
  fallback: "redirectToSignIn",
})
  .with({
    reverification: "strict",
    fallback: async (props: PropsWithChildren) => {
      const { children } = props;
      const keys = await fetchApiKeys({ hideSufix: true });

      return (
        <>
          <APIKeysTableShell apiKeys={keys} />

          {/* TODO: I think this is useful, but can also be a footgun, maybe rename to `unsafe_children` ? */}
          {children}
        </>
      );
    },
  })
  .component(async (props: PropsWithChildren) => {
    const { children } = props;
    const keys = await fetchApiKeys({ hideSufix: false });

    return (
      <>
        <APIKeysTableShell apiKeys={keys} />
        {children}
      </>
    );
  });

export default APIKeysPage;
