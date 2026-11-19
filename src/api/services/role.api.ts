
import { ENDPOINT } from "@/constant/endpoint.constant";
import { TRes, TResApi, TResPagination } from "@/types/app.type";
import { TRole, TToggleRolePermissionReq, TToggleRolePermissionRes, TToggleRoleReq } from "@/types/role.type";
import api from "../core.api";

export async function getRolesApi(query: string): Promise<TResApi<TResPagination<TRole> | null>> {
    try {
        const result = await api.get<TRes<TResPagination<TRole>>>(`${ENDPOINT.ROLE}?${query}`);
        const { data } = result;
        return { status: "success", message: result.message, data: data };
    } catch (error: any) {
        return { status: "error", message: error?.message, data: null };
    }
}

export async function getDetailRoleApi(roleId: string): Promise<TResApi<TRole | null>> {
    try {
        const result = await api.get<TRes<TRole>>(`${ENDPOINT.ROLE}/${roleId}`);
        const { data } = result;
        return { status: "success", message: result.message, data: data };
    } catch (error: any) {
        return { status: "error", message: error?.message, data: null };
    }
}

export async function toggleRolePermissionApi(payload: TToggleRolePermissionReq): Promise<TResApi<TToggleRolePermissionRes | null>> {
    try {
        const result = await api.post<TRes<TToggleRolePermissionRes>>(`${ENDPOINT.TOGGLE_ROLE_PERMISSION}`, payload);
        const { data } = result;
        return { status: "success", message: result.message, data: data };
    } catch (error: any) {
        return { status: "error", message: error?.message, data: null };
    }
}

export async function getToggleRoleApi(payload: TToggleRoleReq): Promise<TResApi<any | null>> {
    try {
        const result = await api.post<TRes<any>>(`${ENDPOINT.TOGGLE_ROLE}/${payload.roleId}`);
        const { data } = result;
        return { status: "success", message: result.message, data: data };
    } catch (error: any) {
        return { status: "error", message: error?.message, data: null };
    }
}

export type TUpdateRoleApi = TRole;
export const updateRolesApi = async (payload: TUpdateRoleApi): Promise<TResApi<TRole | null>> => {
    try {
        const result = await api.patch<TRes<TRole>>(`${ENDPOINT.ROLE}/${payload.id}`, payload);
        const { data } = result;
        return { status: "success", message: result.message, data: data };
    } catch (error: any) {
        return { status: "error", message: error?.message, data: null };
    }
};

export type TCreateRoleApi = { name: string; description: string };
export async function createRolesApi(payload: TCreateRoleApi): Promise<TResApi<boolean | null>> {
    try {
        const result = await api.post<TRes<boolean>>(`${ENDPOINT.ROLE}`, payload);
        const { data } = result;
        return { status: "success", message: result.message, data: data };
    } catch (error: any) {
        return { status: "error", message: error?.message, data: null };
    }
}

export async function deleteRolesApi(payload: string): Promise<TResApi<boolean | null>> {
    try {
        const result = await api.delete<TRes<any>>(`${ENDPOINT.ROLE}/${payload}`);
        const { data } = result;
        return { status: "success", message: result.message, data: data };
    } catch (error: any) {
        return { status: "error", message: error?.message, data: null };
    }
}
