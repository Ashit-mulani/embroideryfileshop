"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAppSelector } from "@/lib/providers/redux-provider";
import { LogOut, Settings } from "lucide-react";
import LogoutBtn from "./LogoutBtn";
import Link from "next/link";

export default function Profile() {
  const user = useAppSelector((state) => state.user.user);

  if (!user) {
    return null;
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="rounded-xl">
        <ProfileAvatar name={user?.name} src={user?.profilePhoto} />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="m-1 w-full">
        <DropdownMenuLabel>
          <div className="flex items-center gap-2">
            <ProfileAvatar name={user?.name} src={user?.profilePhoto} />
            <div className="flex flex-col items-start">
              <span className="capitalize">{user?.name}</span>
              <span className="text-xs">{user?.email}</span>
            </div>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <Link href="/admin/dash/profile">
          <DropdownMenuItem>
            <Settings /> Profile
          </DropdownMenuItem>
        </Link>
        <DropdownMenuSeparator />
        <AlertDialog>
          <AlertDialogTrigger className="w-full">
            <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
              <LogOut /> Logout
            </DropdownMenuItem>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Logout</AlertDialogTitle>
              <AlertDialogDescription>
                Are you sure you want to log out? You will need to sign in again
                to access your account.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction asChild>
                <LogoutBtn />
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

const ProfileAvatar = ({ src, name }: { src?: string; name?: string }) => {
  return (
    <Avatar className="cursor-pointer rounded-md">
      <AvatarImage className="rounded-md" src={src} />
      <AvatarFallback className="rounded-md font-bold">
        {name?.slice(0, 1).toUpperCase()}
      </AvatarFallback>
    </Avatar>
  );
};
