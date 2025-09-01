import DashboardLayout from "@/Layouts/DashboardLayout";
import { Breadcrumb as BreadcrumbItemType, Platform} from "@/types";
import { usePage } from "@inertiajs/react";

type PagePropsItems = {
    platformPage: Platform
}

const ManageFacebook = () => {

    const { platformPage } = usePage<PagePropsItems>().props
    console.log(platformPage)

    const breadcrumbs:  BreadcrumbItemType[] = [
        {
            title: "Home",
            href: "/dashboard",
        },
        {
            title: "Insight",
            href: "/insight",
        },
    ];

    return(
        <DashboardLayout breadcrumbs={breadcrumbs} tittle="Manage Insight Facebook">
            <h1>manage insight Facebook</h1>
        </DashboardLayout>
    )
};

export default ManageFacebook;