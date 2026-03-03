import { useContext } from "react";
import { Navigate, Outlet } from "react-router";
import { UserContext } from "../../context/userContext";
import { toast } from "sonner";

export default function IsAuthenticated() {
    const { accessToken } = useContext(UserContext);
    if (!accessToken) {
        toast.warning("You have to be logged user to access this page!");
        return <Navigate to="/users/login" />;
    }
    return <Outlet />;
}
