import type { CatalogItem, Post } from "@/types/post.type";
import { UserContext } from "@/context/userContext";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useContext } from "react";
import { clearUserData } from "@/utils/localStorageManager";

type UsePostMutationOptions = {
    onSuccess?: (resData: Post) => void;
    onError?: (error: { message: string }) => void;
};

export function useMutDataPost(
    url: string,
    method: string,
    options: UsePostMutationOptions,
    querykey?: string[],
) {
    const queryClient = useQueryClient();
    const { accessToken } = useContext(UserContext);

    return useMutation({
        mutationFn: async (data?: Post | CatalogItem | { liked: string }) => {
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

            if (res.status === 204) {
                return {};
            }

            return await res.json();
        },

        onSuccess: (resData) => {
            queryClient.invalidateQueries({ queryKey: querykey });
            options?.onSuccess?.(resData);
        },

        onError: (err) => {
            options?.onError?.(err);
        },
    });
}
