import * as React from "react";
import { ArrowRight, GalleryVerticalEnd, Hamburger, HamburgerIcon, Menu } from "lucide-react";

import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarMenuSub,
    SidebarMenuSubButton,
    SidebarMenuSubItem,
} from "@/Components/ui/sidebar";
import { Link, usePage } from "@inertiajs/react";
import { sharedData } from "@/types";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/Components/ui/dropdown-menu";

// This is sample data.
const data = {
    navMain: [
        {
            title: "Home",
            url: "#",
            items: [
                {
                    title: "Dashboard",
                    url: "/dashboard",
                },
                {
                    title: "Post Content",
                    url: "/upload",
                },
            ],
        },
        {
            title: "Manage Your Social Account",
            url: "#",
            items: [
                {
                    title: "Manage Facebook",
                    url: "#",
                },
                {
                    title: "Manage Instagram",
                    url: "#",
                },
                {
                    title: "Logout",
                    url: route("logout"),
                },
            ],
        },
    ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
    const { auth } = usePage<sharedData>().props;

    return (
        <Sidebar variant="floating" {...props}>
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            {/* Avatar */}
                            <div className="flex justify-between gap-2">
                                <div className="flex items-center gap-2">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                                        <GalleryVerticalEnd className="h-5 w-5" />
                                    </div>

                                    {/* User Info */}
                                    <div className="flex flex-col gap-0.5 leading-tight">
                                        <span className="font-semibold text-sm text-gray-900">
                                            {auth.user.name}
                                        </span>
                                        <span className="text-xs text-gray-500">
                                            {auth.user.email}
                                        </span>
                                    </div>
                                </div>
                                <DropdownMenu>
                                    <DropdownMenuTrigger className=" flex items-center gap-3 px-2 py-1 rounded-lg transition-colors duration-150">
                                        <Menu className="h-4 w-4" />
                                    </DropdownMenuTrigger>

                                    <DropdownMenuContent className="w-56 rounded-lg border shadow-lg p-2">
                                        <DropdownMenuLabel className="px-2 py-1 text-sm font-medium rounded-md cursor-pointer">
                                            <Link href="/profile">Profile</Link>
                                        </DropdownMenuLabel>

                                        <DropdownMenuSeparator />

                                        <DropdownMenuItem className="px-2 py-2 rounded-md cursor-pointer">
                                            <Link href="/logout">Logout</Link>
                                        </DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </div>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>
            <SidebarContent>
                <SidebarGroup>
                    <SidebarMenu className="gap-2">
                        {data.navMain.map((item) => (
                            <SidebarMenuItem key={item.title}>
                                <SidebarMenuButton asChild>
                                    <a href={item.url} className="font-medium">
                                        {item.title}
                                    </a>
                                </SidebarMenuButton>
                                {item.items?.length ? (
                                    <SidebarMenuSub className="ml-0 border-l-0 px-1.5">
                                        {item.items.map((item) => (
                                            <SidebarMenuSubItem
                                                key={item.title}
                                            >
                                                <SidebarMenuSubButton
                                                    asChild
                                                    isActive={item.isActive}
                                                >
                                                    {item.title === "Logout" ? (
                                                        <Link
                                                            method="post"
                                                            href={item.url}
                                                            className=" relative inline-block w-full text-center text-sm font-medium text-white bg-gradient-to-r from-red-500 to-red-600 px-4 py-2 rounded-lg shadow-md transition-all duration-300 ease-in-out hover:from-red-600 hover:to-red-700 hover:scale-105 hover:shadow-xl after:absolute after:inset-0 after:rounded-lg after:border-2 after:border-transparent hover:after:border-white/30
    "
                                                        >
                                                            {item.title}
                                                        </Link>
                                                    ) : (
                                                        <a href={item.url}>
                                                            {item.title}
                                                        </a>
                                                    )}
                                                </SidebarMenuSubButton>
                                            </SidebarMenuSubItem>
                                        ))}
                                    </SidebarMenuSub>
                                ) : null}
                            </SidebarMenuItem>
                        ))}
                    </SidebarMenu>
                </SidebarGroup>
            </SidebarContent>
        </Sidebar>
    );
}
