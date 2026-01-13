"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import Logo from "@/components/mod/shared/Logo";
import Link from "next/link";
import { BiSolidCategory } from "react-icons/bi";
import { usePathname } from "next/navigation";
import { GalleryVerticalEnd, SquareChartGantt } from "lucide-react";
import { MdSpaceDashboard } from "react-icons/md";
import { MdFeedback } from "react-icons/md";

const overview = [
  {
    name: "Dashboard",
    icon: <MdSpaceDashboard />,
    path: "/admin/dash",
  },
];

const menus = [
  {
    name: "Home Layout",
    icon: <GalleryVerticalEnd />,
    path: "/admin/dash/layout",
  },
  {
    name: "Categories",
    icon: <BiSolidCategory />,
    path: "/admin/dash/categories",
  },
  {
    name: "Products",
    icon: <SquareChartGantt />,
    path: "/admin/dash/products",
  },
];

export default function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar className="dark admin">
      <SidebarHeader className="border-b">
        <Logo className="text-white" />
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent className="flex flex-col gap-2">
            <SidebarGroupLabel>Overview</SidebarGroupLabel>
            {overview.map((m) => (
              <SidebarMenuItem key={m.name}>
                <Link href={m.path} className="w-full">
                  <SidebarMenuButton
                    className={`${pathname === m.path ? "bg-zinc-100 text-black hover:bg-zinc-100 hover:text-black" : "text-muted-foreground"} `}
                  >
                    {m.icon}
                    <span>{m.name}</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            ))}
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupContent className="flex flex-col gap-2">
            <SidebarGroupLabel>Management</SidebarGroupLabel>
            {menus.map((m) => (
              <SidebarMenuItem key={m.name}>
                <Link href={m.path} className="w-full">
                  <SidebarMenuButton
                    className={`${pathname === m.path ? "bg-zinc-100 text-black hover:bg-zinc-100 hover:text-black" : "text-muted-foreground"} `}
                  >
                    {m.icon}
                    <span>{m.name}</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            ))}
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="border-t">
        <SidebarMenuItem>
          <Link href="/admin/dash/feedbacks" className="w-full">
            <SidebarMenuButton
              className={`${pathname === "/admin/dash/feedbacks" ? "bg-zinc-100 text-black hover:bg-zinc-100 hover:text-black" : "text-muted-foreground"} `}
            >
              <MdFeedback /> Feedbacks
            </SidebarMenuButton>
          </Link>
        </SidebarMenuItem>
      </SidebarFooter>
    </Sidebar>
  );
}
