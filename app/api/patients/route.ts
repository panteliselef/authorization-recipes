import { getPatientNames } from "@/lib/db/patients";
import { waitFor } from "@/lib/server";
import { auth, protectRoute } from "@clerk/nextjs/server";

// export const DELETE = protect({
//   permission: "org:patients:delete",
// })
//   .protect({
//     assurance: {
//       level: "L2.secondFactor",
//       maxAge: "A0.1min",
//     },
//   })

//   //TODO: Support ctx argument { params }: { params: { patientId: string } }
//   .route(async (auth, req) => {
//     console.log(req.url);
//     await waitFor();
//     const patients = getPatientNames(auth, orgId);
//     return new Response(
//       JSON.stringify({
//         patients,
//       }),
//       { status: 200 }
//     );
//   });

// export const GET = protectRoute()
//   .with({ permission: "org:patients:read" })
//   .route(async (auth, req) => {
//     console.log(req.url);
//     await waitFor();
//     const patients = getPatientNames(auth.orgId);
//     return new Response(
//       JSON.stringify({
//         patients,
//       }),
//       { status: 200 }
//     );
//   });

export const POST = async (req: Request) => {
  const { userId } = await auth();
  if (!userId) {
    return new Response(JSON.stringify({ error: "no user" }), { status: 401 });
  }

  // shouldReverifyUser({
  //   level: 'firstFactor',
  //   afterMinutes: 10
  // })

  if(shouldReverifyUser('strict')){
    return reverificationMismatchResponse()
  }


  db.update(...)
};

function __experimental_reverificationMismatchResponse() {
  throw new Error("Function not implemented.");
}

