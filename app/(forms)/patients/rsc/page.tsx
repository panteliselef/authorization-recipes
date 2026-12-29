import { DeletePatientButton } from "./delete-button";
import { getPatientNames } from "@/lib/db/patients";
import { waitFor } from "@/lib/server";
import { auth } from "@clerk/nextjs/server";

async function fetchPatients(orgId: string) {
  await waitFor();
  return getPatientNames(orgId);
}

const Page = async () => {
  const { orgId } = await auth.protect({ permission: "org:patients:read" });
  const patientNames = await fetchPatients(orgId!);

  return (
    <>
      <h1 className="text-2xl">All patients:</h1>
      <ul>
        {/* <form> */}
        {patientNames.map((name) => (
          <li key={name}>
            {name}

            <DeletePatientButton name={name} />
          </li>
        ))}
        {/* </form> */}
      </ul>
    </>
  );
};

export default Page;
