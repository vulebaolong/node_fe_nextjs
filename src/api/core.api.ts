import axios, { AxiosRequestConfig, InternalAxiosRequestConfig } from "axios";
import { NEXT_PUBLIC_BASE_DOMAIN_BE_API } from "@/constant/app.constant";
import { ENDPOINT } from "@/constant/endpoint.constant";

const transport = axios.create({
    baseURL: `${NEXT_PUBLIC_BASE_DOMAIN_BE_API}/`,
    withCredentials: true,
});

// Auth requests use the same cookie settings without entering the refresh interceptor.
const authTransport = axios.create({
    baseURL: `${NEXT_PUBLIC_BASE_DOMAIN_BE_API}/`,
    withCredentials: true,
});

let refreshPromise: Promise<void> | null = null;
let logoutPromise: Promise<void> | null = null;

export function logout(): Promise<void> {
    if (!logoutPromise) {
        logoutPromise = authTransport.post(ENDPOINT.AUTH.LOGOUT)
            .then(() => undefined)
            .catch((error: unknown) => {
                console.warn("Logout API failed:", error);
            })
            .finally(() => {
                logoutPromise = null;
                if (typeof window !== "undefined") window.location.replace("/login");
            });
    }
    return logoutPromise;
}

type RetryConfig = InternalAxiosRequestConfig & { _retry?: boolean };

export function refreshAccessToken(): Promise<void> {
    if (!refreshPromise) {
        // The browser sends the HttpOnly refresh cookie only to /api/auth/refresh-token.
        // Set-Cookie on the response updates the access cookie before requests are retried.
        refreshPromise = authTransport.post(ENDPOINT.AUTH.REFRESH_TOKEN)
            .then(() => undefined)
            .catch(async (error: unknown) => {
                if (axios.isAxiosError(error) && [401, 403].includes(error.response?.status ?? 0)) {
                    await logout().catch(() => undefined);
                }
                throw error;
            })
            .finally(() => { refreshPromise = null; });
    }
    return refreshPromise;
}

transport.interceptors.response.use(
    (response) => response,
    async (error: unknown) => {
        if (!axios.isAxiosError(error)) throw error;
        const config = error.config as RetryConfig | undefined;
        const status = error.response?.status;
        const isAuthRequest = config?.url?.replace(/^\//, "").startsWith("auth/")
            && config.url.replace(/^\//, "") !== ENDPOINT.AUTH.GET_INFO;

        if (config && status === 403 && !config._retry && !isAuthRequest) {
            config._retry = true;
            await refreshAccessToken();
            return transport.request(config);
        }

        // Backend contract: 403 = expired access token, 401 = invalid session.
        // A retried request must never start another refresh cycle.
        if (!isAuthRequest && (status === 401 || (status === 403 && config?._retry))) {
            await logout().catch(() => undefined);
        }

        const message = error.response?.data?.message;
        error.message = Array.isArray(message) ? message.join(", ") : message || error.message;
        throw error;
    },
);

// Return the backend response body so services and query hooks share one response shape.
const api = {
    async get<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
        return (await transport.get<T>(url, config)).data;
    },
    async post<T>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<T> {
        return (await transport.post<T>(url, data, config)).data;
    },
    async put<T>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<T> {
        return (await transport.put<T>(url, data, config)).data;
    },
    async patch<T>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<T> {
        return (await transport.patch<T>(url, data, config)).data;
    },
    async delete<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
        return (await transport.delete<T>(url, config)).data;
    },
};

export default api;
