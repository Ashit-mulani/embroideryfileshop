import React from "react";
import { Button } from "../ui/button";
import { BsArrowUpRight } from "react-icons/bs";
import { Loader } from "./Loader";
import { cn } from "@/lib/utils";

type SendBtnProps = {
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  type?: "button" | "submit" | "reset";
  isLoading?: boolean;
  className?: string;
};

const SendBtn: React.FC<SendBtnProps> = ({
  onClick,
  type = "button",
  isLoading = false,
  className = "",
}) => {
  return (
    <Button
      disabled={isLoading}
      onClick={onClick}
      type={type}
      variant="outline"
      className={cn("p-5.5", className)}
      size="icon"
    >
      {isLoading ? (
        <Loader />
      ) : (
        <BsArrowUpRight strokeWidth={1} className="text-blue-500" />
      )}
    </Button>
  );
};

export default SendBtn;
