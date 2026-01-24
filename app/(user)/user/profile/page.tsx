"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { useSize } from "@/hooks/useSize";
import { Package, User } from "lucide-react";
import OrderData from "./OrderData";
import ProfileData from "./ProfileData";

function useDynamicProfileTitle(hash: string) {
  useEffect(() => {
    let title = "Profile";
    if (hash === "order") {
      title = "Profile | Order";
    }
    document.title = title;
  }, [hash]);
}

function useHashValue() {
  const getHash = () =>
    typeof window !== "undefined" ? window.location.hash.replace(/^#/, "") : "";
  const [hash, setHash] = useState(getHash());

  useEffect(() => {
    const onHashChange = () => setHash(getHash());
    window.addEventListener("hashchange", onHashChange);
    setHash(getHash());
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  return [
    hash,
    (h: string) => {
      window.location.hash = h;
    },
  ] as const;
}

const ProfilePage = () => {
  const isMobile = useSize(700);
  const [hash, setHash] = useHashValue();
  const showOrder = hash === "order";

  useDynamicProfileTitle(hash);

  return (
    <div className="flex items-start">
      {isMobile ? (
        <MobileProfilePageMenu setHash={setHash} showOrder={showOrder} />
      ) : (
        <DesktopProfilePageMenu setHash={setHash} showOrder={showOrder} />
      )}
      <div className={`h-full w-full ${!isMobile && "border-l"} p-2 sm:p-4`}>
        {showOrder ? <OrderData /> : <ProfileData />}
      </div>
    </div>
  );
};

export default ProfilePage;

interface ProfilePageMenuProps {
  setHash: (h: string) => void;
  showOrder: boolean;
}

export function DesktopProfilePageMenu({
  setHash,
  showOrder,
}: ProfilePageMenuProps) {
  return (
    <div className="flex w-70 flex-col gap-1 p-2">
      <Button
        variant={showOrder ? "secondary" : "default"}
        onClick={() => setHash("")}
        className="flex items-center gap-2"
      >
        <User size={18} />
        <span className="tracking-wide">Profile</span>
      </Button>
      <Button
        variant={showOrder ? "default" : "secondary"}
        onClick={() => setHash("order")}
        className="flex items-center gap-2"
      >
        <Package size={18} />
        <span className="tracking-wide">Order</span>
      </Button>
    </div>
  );
}

export function MobileProfilePageMenu({
  setHash,
  showOrder,
}: ProfilePageMenuProps) {
  return (
    <div className="bg-background fixed right-0 bottom-0 left-0 z-20 flex border-t">
      <Button
        onClick={() => setHash("")}
        className={`hover:bg-accent flex w-1/2 cursor-pointer items-center justify-center gap-2 py-3 text-base font-semibold transition active:scale-97 ${!showOrder ? "bg-accent" : ""}`}
        aria-label="Profile tab"
        variant={!showOrder ? "default" : "secondary"}
      >
        <User size={18} />
        <span className="tracking-wide">Profile</span>
      </Button>

      <div className="bg-muted w-px" />

      <Button
        onClick={() => setHash("order")}
        className={`hover:bg-accent flex w-1/2 cursor-pointer items-center justify-center gap-2 py-3 text-base font-semibold transition active:scale-97 ${showOrder ? "bg-accent" : ""}`}
        aria-label="Order tab"
        variant={showOrder ? "default" : "secondary"}
      >
        <Package size={18} />
        <span className="tracking-wide">Order</span>
      </Button>
    </div>
  );
}
