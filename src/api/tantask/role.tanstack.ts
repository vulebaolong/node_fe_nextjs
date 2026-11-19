import { buildQueryString } from "@/helpers/build-query";
import {
   createRolesApi,
   deleteRolesApi,
   getDetailRoleApi,
   getRolesApi,
   getToggleRoleApi,
   TCreateRoleApi,
   toggleRolePermissionApi,
   TUpdateRoleApi,
   updateRolesApi
} from "@/api/services/role.api";
import { TPayloadTable } from "@/components/custom/table/TableCustom";
import { resError } from "@/helpers/function.helper";
import { TToggleRolePermissionReq, TToggleRoleReq } from "@/types/role.type";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";

export const useRoles = (payload: TPayloadTable) => {
    return useQuery({
        queryKey: ["roles", payload],
        queryFn: async () => {
            const { data, status, message } = await getRolesApi(
                buildQueryString(payload)
            );
            if (status === "error" || data === null) throw new Error(message);
            console.log({ useRoles: data });
            return data;
        },
    });
};

export const useUpdateRoles = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (payload: TUpdateRoleApi) => {
            const { data, status, message } = await updateRolesApi(payload);
            if (status === "error" || data === null) throw new Error(message);
            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [`roles`] });
            toast.success(`Update role successfully`);
        },
        onError: (error) => {
            toast.error(resError(error, `Update role failed`));
        },
    });
};

export const useDetailRole = (id: string) => {
    return useQuery({
        queryKey: [`detail-role`, id],
        queryFn: async () => {
            const { data, status, message } = await getDetailRoleApi(id);
            if (status === "error" || data === null) throw new Error(message);
            return data;
        },
    });
};

export const useToggleRolePermission = () => {
    return useMutation({
        mutationFn: async (payload: TToggleRolePermissionReq) => {
            const { data, status, message } = await toggleRolePermissionApi(payload);
            if (status === "error" || data === null) throw new Error(message);
            return data;
        },
    });
};

export const useToggleRole = () => {
    return useMutation({
        mutationFn: async (payload: TToggleRoleReq) => {
            const { data, status, message } = await getToggleRoleApi(payload);
            if (status === "error" || data === null) throw new Error(message);
            return data;
        },
    });
};

export const useCreateRoles = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (payload: TCreateRoleApi) => {
            const { data, status, message } = await createRolesApi(payload);
            if (status === "error" || data === null) throw new Error(message);
            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [`roles`] });
            toast.success(`Create role successfully`);
        },
        onError: (error) => {
            toast.error(resError(error, `Create role failed`));
        },
    });
};

export const useDeleteRoles = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (payload: string) => {
            const { data, status, message } = await deleteRolesApi(payload);
            if (status === "error" || data === null) throw new Error(message);
            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [`roles`] });
            toast.success(`Delete role successfully`);
        },
        onError: (error) => {
            toast.error(resError(error, `Delete role failed`));
        },
    });
};
