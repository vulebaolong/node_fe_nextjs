import { onOffGoogleAuthenticatorApi } from "@/api/services/google-authenticator.api";
import { useMutation } from "@tanstack/react-query";

export const useOnOffGoogleAuthenticator = () => {
   return useMutation({
      mutationFn: async () => {
         const { data, status, message } = await onOffGoogleAuthenticatorApi();
         if (status === "error" || data === null) throw new Error(message);
         return data;
      },
   });
};
