"use client";

import type { ReactElement } from "react";

const Header = ({ title, icon }: { title: string; icon?: ReactElement }) => {
  return (
    <div className="flex items-center justify-between">
      <h1 className="flex items-center gap-2 font-semibold sm:text-2xl text-muted-foreground text-xl">
        {icon}
        {title}
      </h1>
    </div>
  );
};

export default Header;
