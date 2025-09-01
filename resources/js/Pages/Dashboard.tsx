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
import toast, { Toaster } from "react-hot-toast"
import DashboardLayout from "@/Layouts/DashboardLayout"
import { Breadcrumb as BreadcrumbItemType } from "@/types"
import { Link, usePage } from "@inertiajs/react"
import { useEffect } from "react"
import ManageFacebook from "./Insight/ManageFacebook"

export default function Page() {
  const { flash } = usePage().props;

  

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

useEffect(() => {
        if (flash?.success) {
            toast.success(flash.success);
        }
        if (flash?.error) {
            toast.error(flash.error);
        }
    }, [flash]);

  return (
    <DashboardLayout breadcrumbs={breadcrumbs} tittle="Dashboard">
      <h1>dashboard</h1>
      <a
        href="/auth/facebook/redirect"
        className="inline-block px-4 py-2 text-white bg-blue-500 rounded-md hover:bg-blue-600"
      >
        Facebook
      </a>

      <a
        href="/auth/tiktok/redirect"
        className="inline-block px-4 py-2 text-white bg-blue-500 rounded-md hover:bg-blue-600"
      >
        Tiktok
      </a>
    </DashboardLayout>
  );
};
