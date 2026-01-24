import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Brand Name | admin auth",
  openGraph: {
    title: "Brand Name | admin auth",
    type: "website",
  },
};


export default function AdminAuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <div className="p-2 pt-8 flex items-start justify-center w-full">
        {children}
      </div>
    </>
  );
}
