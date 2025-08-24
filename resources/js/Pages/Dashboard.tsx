import { AppSidebar } from "@/Components/app-sidebar"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/Components/ui/breadcrumb"
import { Separator } from "@/Components/ui/separator"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/Components/ui/sidebar"
import DashboardLayout from "@/Layouts/DashboardLayout"
import { Breadcrumb as BreadcrumbItemType } from "@/types"
import { Link } from "@inertiajs/react"

export default function Page() {
  
   const breadcrumbs:  BreadcrumbItemType[] = [
        {
            title: "Home",
            href: "/dashboard",
        },
        {
            title: "Dashboard",
            href: "/dashboard",
        },
    ];

  return (
    <DashboardLayout breadcrumbs={breadcrumbs} tittle="Dashboard">
      <h1>dashboard</h1>
      <a href="/auth/facebook/redirect">
        facebook
      </a>
    </DashboardLayout>
  );
};
