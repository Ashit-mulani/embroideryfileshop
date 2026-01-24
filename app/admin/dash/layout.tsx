import AppSidebar from "@/components/mod/admin/navigation/AppSidebar";
import AppTopbar from "@/components/mod/admin/navigation/AppTopbar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import AdminAuth from "@/hooks/use-adminAuth";
import type { Metadata } from "next";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: "Brand Name",
  openGraph: {
    title: "Brand Name",
    type: "website",
  },
};

export default function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <AdminAuth>
        <SidebarProvider>
          <div className="bg-background flex w-full">
            <AppSidebar />
            <main className="flex min-w-0 flex-1 flex-col">
              <div className="bg-background sticky top-0 z-30 flex w-full items-center gap-1 p-2">
                <SidebarTrigger className="opacity size-9 cursor-pointer" />
                <AppTopbar />
              </div>
              <div className="px-4 md:px-6">{children}</div>
            </main>
          </div>
          <Toaster position="top-center" />
        </SidebarProvider>
      </AdminAuth>
    </>
  );
}
