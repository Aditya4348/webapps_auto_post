import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Breadcrumb as BreadcrumbItemType, PageProps } from "@/types";
import { Head } from "@inertiajs/react";
import DeleteUserForm from "./Partials/DeleteUserForm";
import UpdatePasswordForm from "./Partials/UpdatePasswordForm";
import UpdateProfileInformationForm from "./Partials/UpdateProfileInformationForm";
import DashboardLayout from "@/Layouts/DashboardLayout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/Components/ui/tabs";
import { cn } from "@/lib/utils";
import AppearanceApp from "./Partials/Apperance";

export default function Edit({
    mustVerifyEmail,
    status,
}: PageProps<{ mustVerifyEmail: boolean; status?: string }>) {
    const Breadcrumb: BreadcrumbItemType[] = [
        {
            title: "Dashboard",
            href: "/dashboard",
        },
        {
            title: "Profile",
            href: "/profile",
        },
    ];

    return (
        <DashboardLayout tittle="Profile" breadcrumbs={Breadcrumb}>
            <Head title="Profile" />

            <Tabs defaultValue="profile" className="w-[400px]">
                <TabsList>
                    <TabsTrigger value="profile">Profile</TabsTrigger>
                    <TabsTrigger value="apperance">Apperance</TabsTrigger> 
                </TabsList>
                <TabsContent value="apperance">
                    <AppearanceApp />
                </TabsContent>
                <TabsContent value="profile">
                    <div className="py-12">
                        <div className="mx-auto max-w-7xl space-y-6 sm:px-6 lg:px-8">
                            <div className=" p-4 shadow sm:rounded-lg sm:p-8">
                                <UpdateProfileInformationForm
                                    mustVerifyEmail={mustVerifyEmail}
                                    status={status}
                                    className="max-w-xl"
                                />
                            </div>

                            <div className=" p-4 shadow sm:rounded-lg sm:p-8">
                                <UpdatePasswordForm className="max-w-xl" />
                            </div>

                            <div className=" p-4 shadow sm:rounded-lg sm:p-8">
                                <DeleteUserForm className="max-w-xl" />
                            </div>
                        </div>
                    </div>
                </TabsContent>
            </Tabs>
        </DashboardLayout>
    );
}
