import { __experimental_protectComponent } from "@clerk/nextjs";

const Page = __experimental_protectComponent()
  .with({
    reverification: "lax",
    fallback: "modal",
  })
  .component(() => {
    return (
      <>
        <h1>dwada</h1>
      </>
    );
  });

export default Page;
