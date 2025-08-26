import AppBreadcrumb from "@/Components/app-breadcrumb";
import { AppSidebar } from "@/Components/app-sidebar";
import {
    Breadcrumb,
    BreadcrumbEllipsis,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "@/Components/ui/breadcrumb";
import { Separator } from "@/Components/ui/separator";
import {
    SidebarInset,
    SidebarProvider,
    SidebarTrigger,
} from "@/Components/ui/sidebar";
import { Breadcrumb as BreadcrumbItemType } from "@/types";
import { cn } from "@/lib/utils";
import { Head } from "@inertiajs/react";
import toast, { Toaster } from "react-hot-toast";
import { useEffect } from "react";

const DashboardLayout = ({
    children,
    className,
    tittle,
    breadcrumbs = [],
}: {
    children: React.ReactNode;
    className?: string;
    tittle?: string;
    breadcrumbs?: BreadcrumbItemType[];
}) => {


    return (
        <SidebarProvider
            style={
                {
                    "--sidebar-width": "19rem",
                } as React.CSSProperties
            }
        >
            <Head title={tittle} />
            <Toaster position="top-right" />

            <AppSidebar />
            <SidebarInset>
                <header className="flex h-16 shrink-0 items-center gap-2 px-4">
                    <SidebarTrigger className="-ml-1" />
                    <Separator orientation="vertical" className="mr-2 h-4" />
                    <AppBreadcrumb breadcrumbItems={breadcrumbs} />
                </header>
                <main className={cn("p-6", className)}>{children}</main>
            </SidebarInset>
        </SidebarProvider>
    );
};

export default DashboardLayout;
