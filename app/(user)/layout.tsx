import Infobar from "@/components/mod/user/navigation/Infobar";
import Topbar from "@/components/mod/user/navigation/Topbar";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "sonner";
import type { Metadata } from "next";
import Footer from "@/components/mod/user/footer";

export const metadata: Metadata = {
  title: "Brand Name",
  description: "Brand Name - Discover products, shop easily",
  openGraph: {
    title: "Brand Name",
    description: "Brand Name - Discover products, shop easily",
    type: "website",
  },
};

export default function UserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <TooltipProvider>
        <div className="flex w-full justify-center">
          <main className="flex w-full min-w-0 flex-1 flex-col">
            <nav className="bg-background border-muted sticky top-0 z-30 flex w-full flex-col border">
              <div className="border-muted w-full border">
                <div className="mx-auto w-full max-w-[1400px]">
                  <Topbar />
                </div>
              </div>
              <div className="mx-auto w-full max-w-[1400px]">
                <Infobar />
              </div>
            </nav>
            <div className="flex w-full justify-center">
              <div className="w-full max-w-[1400px] px-2 md:px-3">
                {children}
                <div className="m-10">
                  <Footer />
                </div>
              </div>
            </div>
          </main>
        </div>
        <Toaster position="top-center" />
      </TooltipProvider>
    </>
  );
}
