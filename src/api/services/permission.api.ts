
import { ENDPOINT } from "@/constant/endpoint.constant";
import api from "../core.api";
import { TRes, TResApi, TResPagination } from "@/types/app.type";
import { TListPermissionByRole, TPermission } from "@/types/permission.type";

export async function getListPermissionByRoleApi(roleId: string): Promise<TResApi<TResPagination<TListPermissionByRole> | null>> {
   try {
      const result = await api.get<TRes<TResPagination<TListPermissionByRole>>>(`${ENDPOINT.LIST_PERMISSION_BY_ROLE}/${roleId}?pageSize=100`);
      const { data } = result;
      return { status: "success", message: result.message, data: data };
   } catch (error: any) {
      return { status: "error", message: error?.message, data: null };
   }
}

export async function getPermissionsApi(query: string): Promise<TResApi<TResPagination<TPermission> | null>> {
    try {
        const result = await api.get<TRes<TResPagination<TPermission>>>(`${ENDPOINT.PERMISSION}?${query}`);
        const { data } = result;
        return { status: "success", message: result.message, data: data };
    } catch (error: any) {
        return { status: "error", message: error?.message, data: null };
    }
}

export type TCreatePermissionApi = { name: string; endpoint: string; method: string; module: string };
export async function createPermissionsApi(payload: TCreatePermissionApi): Promise<TResApi<boolean | null>> {
    try {
        const result = await api.post<TRes<boolean>>(`${ENDPOINT.PERMISSION}`, payload);
        const { data } = result;
        return { status: "success", message: result.message, data: data };
    } catch (error: any) {
        return { status: "error", message: error?.message, data: null };
    }
}

export type TUpdatePermissionApi = TPermission;
export const updatePermissionsApi = async (payload: TUpdatePermissionApi): Promise<TResApi<TPermission | null>> => {
    try {
        const result = await api.patch<TRes<TPermission>>(`${ENDPOINT.PERMISSION}/${payload.id}`, payload);
        const { data } = result;
        return { status: "success", message: result.message, data: data };
    } catch (error: any) {
        return { status: "error", message: error?.message, data: null };
    }
};

export async function deletePermissionsApi(payload: string): Promise<TResApi<boolean | null>> {
    try {
        const result = await api.delete<TRes<any>>(`${ENDPOINT.PERMISSION}/${payload}`);
        const { data } = result;
        return { status: "success", message: result.message, data: data };
    } catch (error: any) {
        return { status: "error", message: error?.message, data: null };
    }
}
