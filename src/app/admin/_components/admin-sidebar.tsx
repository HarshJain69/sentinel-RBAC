
"use client";

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { SidebarHeader, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarContent } from "@/components/ui/sidebar";
import { LayoutDashboard, ShieldCheck, Users, History, Shield } from "lucide-react";

const menuItems = [
    { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
    { href: "/admin/users", label: "Users", icon: Users },
    { href: "/admin/permissions", label: "Permissions", icon: ShieldCheck },
    { href: "/admin/audit", label: "Audit Log", icon: History },
];

export function AdminSidebar() {
    const pathname = usePathname();

    return (
        <>
            <SidebarHeader>
                <Link href="/" className="flex items-center gap-2 text-lg font-bold font-headline text-sidebar-foreground">
                    <Shield />
                    <span className="group-data-[collapsible=icon]:hidden">Sentinel</span>
                </Link>
            </SidebarHeader>
            <SidebarContent>
                <SidebarMenu>
                    {menuItems.map((item) => (
                        <SidebarMenuItem key={item.href}>
                            <SidebarMenuButton
                                asChild
                                isActive={pathname === item.href}
                                tooltip={item.label}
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
        </>
    );
}
