
import { ENDPOINT } from "@/constant/endpoint.constant";
import { TRes, TResApi } from "@/types/app.type";
import { TCreateReactionArticleReq, TReaction } from "@/types/reactioin.type";
import api from "../core.api";

export async function createReactionArticleApi(payload: TCreateReactionArticleReq): Promise<TResApi<TReaction | null>> {
   try {
      const result = await api.post<TRes<TReaction>>(ENDPOINT.REACTION, payload);
      const { data } = result;
      return { status: "success", message: result.message, data: data };
   } catch (error: any) {
      return { status: "error", message: error?.message, data: null };
   }
}
