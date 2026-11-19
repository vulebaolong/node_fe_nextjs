import { buildQueryString } from "@/helpers/build-query";
import { TCreateCommentReq } from "@/types/comment.type";
import { useMutation, useQuery } from "@tanstack/react-query";
import { createCommentApi, getCommentByArticleApi } from "../services/comment.api";
import { TPayloadTable } from "@/components/custom/table/TableCustom";

export const useCreateComment = () => {
    return useMutation({
        mutationFn: async (payload: TCreateCommentReq) => {
            const { data, status, message } = await createCommentApi(payload);
            if (status === "error" || data === null) throw new Error(message);
            console.log({ useCreateComment: data });
            return data;
        },
    });
};

export const useGetCommentByArticle = (payload: TPayloadTable) => {
    return useQuery({
        queryKey: ["get-comment-by-article", payload],
        queryFn: async () => {
            const query = buildQueryString(payload);

            const { data, status, message } = await getCommentByArticleApi(query);
            if (status === "error" || data === null) throw new Error(message);
            
            console.log({ useGetCommentByArticle: data });
            return data;
        },
    });
};
