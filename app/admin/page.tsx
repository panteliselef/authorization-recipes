"use client";

import { Button } from "@/components/ui/button";
import { seedPatients } from "@/lib/db/seed";
import { useAuth } from "@clerk/nextjs";
import Link from "next/link";

export default function Page() {
  const { orgId } = useAuth();
  return (
    <>
      <Button
        onClick={async () => {
          await seedPatients(orgId!);
        }}
      >
        Seed DB
      </Button>
      <Button>
        <Link href="/stripe/rsc-hide-page">
          Go to Stripe (RSC hide w/ Modal)
        </Link>
      </Button>
    </>
  );
}
