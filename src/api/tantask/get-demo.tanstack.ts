import api from "../core.api";
import { buildQueryString } from "@/helpers/build-query";
import { TQuery, TRes, TResPagination } from "@/types/app.type";
import { useQuery } from "@tanstack/react-query";

export const useGetDemo = (endpoint: string, payload: TQuery) => {
    return useQuery({
        queryKey: ["get-data-demo", endpoint, payload],
        queryFn: async () => {
            const queryString = buildQueryString(payload);

            return api.get<TRes<TResPagination<unknown>>>(`${endpoint}?${queryString}`);
        },
    });
};
