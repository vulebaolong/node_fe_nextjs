import { createArticleApi, getAllArticleApi, getMyArticleApi, getOtherArticleApi } from "@/api/services/article.api";
import { TPayloadTable } from "@/components/custom/table/TableCustom";
import { buildQueryString } from "@/helpers/build-query";
import { TQuery } from "@/types/app.type";
import { useMutation, useQuery } from "@tanstack/react-query";

export const useGetAllArticle = (payload: TQuery) => {
    return useQuery({
        queryKey: ["get-all-article", payload],
        queryFn: async () => {
            const query = buildQueryString(payload);
            const { data, status, message } = await getAllArticleApi(query);
            if (status === "error" || data === null) throw new Error(message);

            console.log({ useGetAllArticle: data });
            return data;
        },
    });
};

export const useGetMyArticle = (payload: TQuery) => {
    return useQuery({
        queryKey: ["get-my-article", payload],
        queryFn: async () => {
            const query = buildQueryString(payload);
            const { data, status, message } = await getMyArticleApi(query);
            if (status === "error" || data === null) throw new Error(message);

            console.log({ useGetMyArticle: data });
            return data;
        },
    });
};

export const useGetOtherArticle = (payload: TPayloadTable & { id?: string }) => {
    return useQuery({
        queryKey: ["get-other-article", payload],
        queryFn: async () => {
            const { id } = payload;
            console.log({ id });
            if (!id) throw new Error("ID is required");
            const query = `/${id}?${buildQueryString(payload)}`;

            const { data, status, message } = await getOtherArticleApi(query);
            if (status === "error" || data === null) throw new Error(message);

            console.log({ useGetOtherArticle: data });
            return data;
        },
    });
};

export const useCreateArticle = () => {
    return useMutation({
        mutationFn: async (payload: FormData) => {
            const { data, status, message } = await createArticleApi(payload);
            if (status === "error" || data === null) throw new Error(message);
            return data;
        },
    });
};
