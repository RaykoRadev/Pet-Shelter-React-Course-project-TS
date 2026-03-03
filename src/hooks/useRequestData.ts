import { UserContext } from "@/context/userContext";
import { clearUserData } from "@/utils/localStorageManager";
import { useQuery } from "@tanstack/react-query";
import { useContext } from "react";

export function useReqData<T>(url: string, cashData: (string | number)[]) {
    const { accessToken } = useContext(UserContext);
    const query = useQuery<T>({
        queryKey: [...cashData],
        queryFn: async () => {
            const headers = new Headers();
            const options: RequestInit = {
                headers,
            };
            if (accessToken) {
                headers.set("X-Authorization", accessToken);
            }
            const res = await fetch(url, options);

            if (res.status === 401) {
                clearUserData();
            }
            return await res.json();
        },
    });
    return query;
}
