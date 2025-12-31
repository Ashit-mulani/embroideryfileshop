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
import Link from "next/link";
import { BiSolidCategory } from "react-icons/bi";
import { usePathname } from "next/navigation";
import { SquareChartGantt } from "lucide-react";
import { MdSpaceDashboard } from "react-icons/md";
import { IoLogoDocker } from "react-icons/io5";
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
    <Sidebar>
      <SidebarHeader className="border-b">
        <div className="SSN flex items-center gap-2 p-1 text-xl">
          <IoLogoDocker size={26} />
          Brand-Name
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent className="flex flex-col gap-2">
            <SidebarGroupLabel>Overview</SidebarGroupLabel>
            {overview.map((m) => (
              <SidebarMenuItem key={m.name}>
                <Link href={m.path} className="w-full">
                  <SidebarMenuButton
                    isActive={pathname === m.path}
                    className="text-muted-foreground"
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
                    isActive={pathname === m.path}
                    className="text-muted-foreground"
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
              isActive={pathname === "/admin/dash/feedbacks"}
              className="text-muted-foreground"
            >
              <MdFeedback /> Feedbacks
            </SidebarMenuButton>
          </Link>
        </SidebarMenuItem>
      </SidebarFooter>
    </Sidebar>
  );
}
