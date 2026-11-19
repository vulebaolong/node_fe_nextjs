
import { ENDPOINT } from "@/constant/endpoint.constant";
import { TRes, TResApi, TResPagination } from "@/types/app.type";
import { TChatGroup } from "@/types/chat.type";
import { TEditProfileReq, TUser } from "@/types/user.type";
import api from "../core.api";
import { buildQueryString } from "@/helpers/build-query";

export async function uploadAvatarLocalApi(payload: FormData): Promise<TResApi<boolean | null>> {
    try {
        const result = await api.post<TRes<boolean>>(ENDPOINT.UPLOAD_AVATAR_LOCAL, payload);
        const { data } = result;
        return { status: "success", message: result.message, data: data };
    } catch (error: any) {
        return { status: "error", message: error?.message, data: null };
    }
}

export async function uploadAvatarCloudApi(payload: FormData): Promise<TResApi<boolean | null>> {
    try {
        const result = await api.post<TRes<boolean>>(ENDPOINT.UPLOAD_AVATAR_CLOUD, payload);
        const { data } = result;
        return { status: "success", message: result.message, data: data };
    } catch (error: any) {
        return { status: "error", message: error?.message, data: null };
    }
}

export async function findAllUserApi(): Promise<TResApi<TResPagination<TUser> | null>> {
    try {
        const result = await api.get<TRes<TResPagination<TUser>>>(`${ENDPOINT.USER}?pageSize=100`);
        const { data } = result;
        return { status: "success", message: result.message, data: data };
    } catch (error: any) {
        return { status: "error", message: error?.message, data: null };
    }
}

export async function findAllChatGroupOneApi(): Promise<TResApi<TResPagination<TChatGroup> | null>> {
    try {
        const result = await api.get<TRes<TResPagination<TChatGroup>>>(`${ENDPOINT.CHAT_GROUP}?pageSize=100&isOne=true`);
        const { data } = result;
        return { status: "success", message: result.message, data: data };
    } catch (error: any) {
        return { status: "error", message: error?.message, data: null };
    }
}

export async function findAllChatGroupApi(query: string): Promise<TResApi<TResPagination<TChatGroup> | null>> {
    try {
        const result = await api.get<TRes<TResPagination<TChatGroup>>>(`${ENDPOINT.CHAT_GROUP}?${query}`);
        const { data } = result;
        return { status: "success", message: result.message, data: data };
    } catch (error: any) {
        return { status: "error", message: error?.message, data: null };
    }
}

export async function findAllChatGroupManyApi(): Promise<TResApi<TResPagination<TChatGroup> | null>> {
    try {
        const result = await api.get<TRes<TResPagination<TChatGroup>>>(`${ENDPOINT.CHAT_GROUP}?pageSize=100&isOne=false`);
        const { data } = result;
        return { status: "success", message: result.message, data: data };
    } catch (error: any) {
        return { status: "error", message: error?.message, data: null };
    }
}

export async function getDetailUserApi(userId: string): Promise<TResApi<TUser | null>> {
    try {
        const result = await api.get<TRes<TUser>>(`${ENDPOINT.USER}/${userId}`);
        const { data } = result;
        return { status: "success", message: result.message, data: data };
    } catch (error: any) {
        return { status: "error", message: error?.message, data: null };
    }
}

export async function searchNameUserApi(filters: string): Promise<TResApi<TResPagination<TUser> | null>> {
    try {
        const query = buildQueryString({ pagination: { page: 1, pageSize: 100 }, filters: { fullName: filters } });
        const result = await api.get<TRes<TResPagination<TUser>>>(`${ENDPOINT.USER}?${query}`);
        const { data } = result;
        return { status: "success", message: result.message, data: data };
    } catch (error: any) {
        return { status: "error", message: error?.message, data: null };
    }
}

export async function editProfileApi(payload: TEditProfileReq): Promise<TResApi<any | null>> {
    try {
        const result = await api.patch<TRes<any>>(`${ENDPOINT.USER}/${payload.id}`, { fullName: payload.fullName });
        const { data } = result;
        return { status: "success", message: result.message, data: data };
    } catch (error: any) {
        return { status: "error", message: error?.message, data: null };
    }
}
