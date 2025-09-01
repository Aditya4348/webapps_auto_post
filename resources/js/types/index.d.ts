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

export interface PlatformType {
    id: number;
    platform_id: number;
    page_username: string;
    page_name: string;
    page_url: string;
    is_active: boolean;
    page_user_id: number;
    access_token: string;
    refresh_token: string;
    expires_at: string;
    page_data: string;
}

export interface Platform {
    id: number;
    platform_name: string;
    platform_user_id: string;
    platform_username: string;
    access_token: string;
    refresh_token: string;
    expires_at: string;
    platform_data: string;
    is_active: boolean;
}

export interface sharedData {
    user: User;
    roles: string[];
    PlatformType: PlatformType[];
    auth: Auth;
    ziggy: Config & { location: string };
    sidebarOpen: boolean;
    [key: string]: unknown;
}


export type PageProps<
    T extends Record<string, unknown> = Record<string, unknown>,
> = T & {
    auth?: {
        user: User;
        roles: String[];
    };
    flash?: {
        success?: string;
        error?: string;
    };

};