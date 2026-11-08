import { buildQueryString } from "@/helpers/build-query";
import { TfriendshipAction } from "@/types/friend.type";
import { useMutation, useQuery } from "@tanstack/react-query";
import { findOneFriendAction, friendStatusAction, getMyFriendAction, getOtherFriendAction } from "../actions/friend.action";
import { toast } from "react-toastify";
import { resError } from "@/helpers/function.helper";
import { TPayloadTable } from "@/components/custom/table/TableCustom";

export const useFriendStatus = () => {
    return useMutation({
        mutationFn: async (payload: TfriendshipAction) => {
            const { data, status, message } = await friendStatusAction(payload);
            if (status === "error" || data === null) throw new Error(message);
            return data;
        },
        onError: (error) => {
            console.log(error);
            toast.error(resError(error, `Friend status failed`));
        },
    });
};

export const useFindOneFriend = (payload: string) => {
    return useQuery({
        queryKey: ["find-one-friend", payload],
        queryFn: async () => {
            const { data, status, message } = await findOneFriendAction(payload);
            if (status === "error" || data === null) throw new Error(message);
            console.log({ useFindOneFriend: data });
            return data;
        },
    });
};

export const useGetMyFriend = (payload: TPayloadTable) => {
    return useQuery({
        queryKey: ["get-my-article", payload],
        queryFn: async () => {
            const query = buildQueryString(payload);

            const { data, status, message } = await getMyFriendAction(query);
            if (status === "error" || data === null) throw new Error(message);

            console.log({ useGetMyFriend: data });
            return data;
        },
    });
};

export const useGetOtherFriend = (payload: TPayloadTable & { id?: string }) => {
    return useQuery({
        queryKey: ["get-other-article", payload],
        queryFn: async () => {
            const { id } = payload;
            if (!id) throw new Error("ID is required");
            const query = `/${id}?${buildQueryString(payload)}`;

            const { data, status, message } = await getOtherFriendAction(query);
            if (status === "error" || data === null) throw new Error(message);

            console.log({ useGetOtherArticle: data });
            return data;
        },
    });
};
