export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "";

export const isAuthenticatedRoute = (pathname: string) =>
    pathname.startsWith("/requests") ||
    pathname.startsWith("/dashboard") ||
    pathname.startsWith("/admin");
