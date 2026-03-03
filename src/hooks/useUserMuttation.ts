import type { User, UserLogin } from "@/types/user.interface";
import { UserContext } from "@/context/userContext";
import { useMutation } from "@tanstack/react-query";
import { useContext } from "react";
import { clearUserData } from "@/utils/localStorageManager";

type UseUserMutationOptions = {
    onSuccess?: (resData: User) => void;
    onError?: (error: { message: string }) => void;
};

export function useMutDataUser(
    url: string,
    method: string,
    options?: UseUserMutationOptions,
) {
    const { accessToken } = useContext(UserContext);

    return useMutation({
        mutationFn: async (data?: UserLogin) => {
            const headers = new Headers();
            const option: RequestInit = {
                method: method,
                headers,
            };

            headers.set("Content-type", "application/json");

            if (accessToken) {
                headers.set("X-Authorization", accessToken);
            }

            if (typeof data !== "undefined") {
                option.body = JSON.stringify(data);
            }

            const res = await fetch(url, option);

            if (res.status === 400) {
                throw await res.json();
            }

            if (res.status === 401) {
                clearUserData();
            }

            return await res.json();
        },

        onSuccess: (resData) => {
            options?.onSuccess?.(resData);
        },

        onError: (err) => {
            options?.onError?.(err);
        },
    });
}
