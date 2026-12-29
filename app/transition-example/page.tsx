"use client";

import { Suspense, use, useState, useTransition } from "react";

function customPromiseWithResolves() {
  let resolve: PromiseWithResolvers<unknown>["resolve"];
  let reject: PromiseWithResolvers<unknown>["reject"];

  const promise = new Promise((res, rej) => {
    resolve = res;
    reject = rej;
  });

  return {
    promise,
    // @ts-ignore
    resolve,
    // @ts-ignore
    reject,
  };
}

// export default function Page() {
//   const [p] = useState(() => customPromiseWithResolves());

//   return (
//     <>
//       <Suspense fallback="...pending">
//         <Awaitor p={p.promise} />
//       </Suspense>

//       <button
//         onClick={() => {
//           p.resolve(true);
//         }}
//       >
//         Resolve
//       </button>
//     </>
//   );
// }

export default function Page() {
  const [pending, startTransition] = useTransition();
  const [p] = useState(() => customPromiseWithResolves());

  return (
    <>
      {/* <Suspense fallback="...pending">
        <Awaitor p={p.promise} />
      </Suspense> */}

      {pending && "Pending"}

      <button
        onClick={() =>
          startTransition(async () => {
            await new Promise((res) => {
              setTimeout(() => {
                res(true);
              }, 3000);
            });

            p.resolve(true);
          })
        }
      >
        Try
      </button>
      <AnotherButton p={p.promise} />
    </>
  );
}

function AnotherButton(props: { p: Promise<unknown> }) {
  const [pending, startTransition] = useTransition();

  return (
    <>
      {pending && "Pending 2"}

      <button
        onClick={() =>
          startTransition(async () => {
            await props.p;
          })
        }
      >
        Try 2
      </button>
    </>
  );
}

function Awaitor(props: { p: Promise<unknown> }) {
  use(props.p);
  return "DONE";
}
