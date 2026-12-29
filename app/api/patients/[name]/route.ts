import { removePatient } from "@/lib/db/patients";
import { waitFor } from "@/lib/server";
import { protectRoute } from "@clerk/nextjs/server";

export const DELETE = protectRoute()
  .with({
    permission: "org:patients:delete",
  })
  .with({
    reverification: {
      level: "secondFactor",
      afterMinutes: 10,
    },
  })
  .route(async (auth, req, { params }: { params: { name: string } }) => {
    await waitFor();

    removePatient(params.name, auth.orgId);

    return new Response(
      JSON.stringify({
        sucess: true,
      }),
      { status: 200 }
    );
  });
