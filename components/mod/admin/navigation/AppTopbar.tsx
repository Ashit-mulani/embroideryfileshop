import Profile from "@/components/mod/shared/Profile";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";

export default function AppTopbar() {
  return (
    <>
      <nav className="flex w-full items-center justify-between">
        <i></i>
        <div className="flex items-center gap-2">
          <a href="/" target="_blank" rel="noopener noreferrer">
            <Button
              size="icon-sm"
              variant="secondary"
              className="text-muted-foreground"
            >
              <ExternalLink />
            </Button>
          </a>
          <Profile />
        </div>
      </nav>
    </>
  );
}
