import { createContext, useContext } from "react";
import { clearUserData, setUserData } from "../utils/localStorageManager";
import type { User } from "@/types/user.interface";

export const UserContext = createContext({
    _id: "",
    email: "",
    username: "",
    accessToken: "",
    userLoginHandler: (data: User) => {
        setUserData(data);
    },
    userLogoutHandler: () => {
        clearUserData();
    },
});

export function useUserContext() {
    const data = useContext(UserContext);
    return data;
}
