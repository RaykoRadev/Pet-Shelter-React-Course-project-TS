import { UserContext } from "@/context/userContext";
import usePersistedState from "@/hooks/usePersisitedState";
import type { User } from "@/types/user.interface";
import type { ReactNode } from "react";

interface Props {
    children: ReactNode;
}

export default function UserProvider(props: Props) {
    const [authData, setAuthData] = usePersistedState("user", {});

    const userLoginHandler = (userData: User) => {
        setAuthData(userData);
    };

    const userLogoutHandler = () => {
        setAuthData(null);
    };

    return (
        <UserContext.Provider
            value={{ ...authData, userLoginHandler, userLogoutHandler }}
        >
            {props.children}
        </UserContext.Provider>
    );
}
