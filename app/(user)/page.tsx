// "use client";

// import { useAppSelector } from "@/lib/providers/redux-provider";
// import { useGetMe } from "@/lib/tanstack/auth-tanstack";

// export default function page() {
//   const { user } = useAppSelector((state) => state.user);

//   const { data } = useGetMe();

//   console.log(data);

//   return <>{JSON.stringify(user)}</>;
// }

export default function page() {
  return (
    <>
      <div>page</div>
    </>
  );
}
