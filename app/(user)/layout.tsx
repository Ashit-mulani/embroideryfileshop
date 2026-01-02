import { Jsloader } from "@/hooks/use-jsLoader";
import { Toaster } from "sonner";

export default function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <div className="flex justify-center">
        <main className="w-full max-w-[1400px]">{children}</main>
      </div>
      <Jsloader />
      <Toaster position="top-center" />
    </>
  );
}
