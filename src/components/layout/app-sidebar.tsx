"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookHeart, MessageSquare, HeartPulse, Wind, Sparkles, Award } from "lucide-react";
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { PositiveAffirmation } from "@/components/positive-affirmation";
import { Separator } from "@/components/ui/separator";

const menuItems = [
  { href: "/", label: "Chat", icon: MessageSquare },
  { href: "/mood", label: "Mood Tracking", icon: HeartPulse },
  { href: "/breathing", label: "Breathing", icon: Wind },
  { href: "/resources", label: "Resources", icon: BookHeart },
  { href: "/achievements", label: "Achievements", icon: Award },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar variant="inset" side="left">
      <SidebarHeader className="p-4">
        <Link href="/" className="flex items-center gap-2">
          <Sparkles className="w-8 h-8 text-primary-foreground fill-primary" />
          <h1 className="text-xl font-semibold">MindSpark</h1>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.href}
                tooltip={{ children: item.label, side: "right", align: "center" }}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-4">
        <Separator className="my-2" />
        <PositiveAffirmation />
      </SidebarFooter>
    </Sidebar>
  );
}
