import React, { ReactNode, MouseEventHandler } from "react";
import { Button } from "../ui/button";
import { Loader } from "./Loader";

type SocialBtnProps = {
  icon: ReactNode;
  name: string;
  onClick: MouseEventHandler<HTMLButtonElement>;
  isLoding?: boolean;
};

export const SocialBtn: React.FC<SocialBtnProps> = ({
  icon,
  name,
  onClick,
  isLoding,
}) => {
  return (
    <Button
      disabled={isLoding}
      variant="outline"
      onClick={onClick}
      className="flex items-center gap-2 p-5.5 w-full font-medium"
    >
      {isLoding ? <Loader /> : icon}
      {name}
    </Button>
  );
};
