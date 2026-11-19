
import { ENDPOINT } from "@/constant/endpoint.constant";
import { TRes, TResApi, TResPagination } from "@/types/app.type";
import { TArticle } from "@/types/article.type";
import api from "../core.api";

export async function getAllArticleApi(query: string): Promise<TResApi<TResPagination<TArticle> | null>> {
   try {
      const result = await api.get<TRes<TResPagination<TArticle>>>(`${ENDPOINT.ARTICLE_ALL}?${query}`);
      const { data } = result;
      return { status: "success", message: result.message, data: data };
   } catch (error: any) {
      return { status: "error", message: error?.message, data: null };
   }
}

export async function getMyArticleApi(query: string): Promise<TResApi<TResPagination<TArticle> | null>> {
   try {
      const result = await api.get<TRes<TResPagination<TArticle>>>(`${ENDPOINT.ARTICLE_MY}?${query}`);
      const { data } = result;
      return { status: "success", message: result.message, data: data };
   } catch (error: any) {
      return { status: "error", message: error?.message, data: null };
   }
}

export async function getOtherArticleApi(query: string): Promise<TResApi<TResPagination<TArticle> | null>> {
   try {
      const result = await api.get<TRes<TResPagination<TArticle>>>(`${ENDPOINT.ARTICLE_OTHER}${query}`);
      const { data } = result;
      return { status: "success", message: result.message, data: data };
   } catch (error: any) {
      return { status: "error", message: error?.message, data: null };
   }
}

export async function createArticleApi(payload: FormData): Promise<TResApi<any| null>> {
   try {
      const result = await api.post<TRes<any>>(ENDPOINT.ARTICLE, payload);
      const { data } = result;
      return { status: "success", message: result.message, data: data };
   } catch (error: any) {
      return { status: "error", message: error?.message, data: null };
   }
}
