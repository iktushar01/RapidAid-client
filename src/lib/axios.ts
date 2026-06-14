import axios from "axios";
import type { ApiResponse } from "@/types/api.types";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

if (!API_BASE_URL) {
    throw new Error("NEXT_PUBLIC_API_BASE_URL is not defined");
}

export const apiClient = axios.create({
    baseURL: API_BASE_URL,
    withCredentials: true,
    headers: { "Content-Type": "application/json" },
    timeout: 60000,
});

apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
        const message =
            error?.response?.data?.message ||
            error?.message ||
            "Request failed";
        return Promise.reject(new Error(message));
    },
);

export async function apiGet<T>(url: string, params?: Record<string, unknown>) {
    const { data } = await apiClient.get<ApiResponse<T>>(url, { params });
    return data;
}

export async function apiPost<T>(url: string, body?: unknown) {
    const { data } = await apiClient.post<ApiResponse<T>>(url, body);
    return data;
}

export async function apiPatch<T>(url: string, body?: unknown) {
    const { data } = await apiClient.patch<ApiResponse<T>>(url, body);
    return data;
}
