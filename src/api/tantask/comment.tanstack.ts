import { buildQueryString } from "@/helpers/build-query";
import { TCreateCommentReq } from "@/types/comment.type";
import { useMutation, useQuery } from "@tanstack/react-query";
import { createCommentAction, getCommentByArticleAction } from "../actions/comment.action";
import { TPayloadTable } from "@/components/custom/table/TableCustom";

export const useCreateComment = () => {
    return useMutation({
        mutationFn: async (payload: TCreateCommentReq) => {
            const { data, status, message } = await createCommentAction(payload);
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

            const { data, status, message } = await getCommentByArticleAction(query);
            if (status === "error" || data === null) throw new Error(message);
            
            console.log({ useGetCommentByArticle: data });
            return data;
        },
    });
};
