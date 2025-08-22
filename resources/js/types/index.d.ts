import { Breadcrumb } from "@/Components/ui/breadcrumb";

export interface User {
    id: number;
    name: string;
    email: string;
    email_verified_at?: string;
}

export interface Breadcrumb {
    title: string;
    href: string;
}

export interface Page {
    title: string;
    breadcrumbs: Breadcrumb[];
}

export interface sharedData {
    user: User;
    roles: string[];
    auth: Auth;
    ziggy: Config & { location: string };
    sidebarOpen: boolean;
    [key: string]: unknown;
}


export type PageProps<
    T extends Record<string, unknown> = Record<string, unknown>,
> = T & {
    auth: {
        user: User;
        roles: String[];
    };
};