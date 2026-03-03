import "./Navbar.css";
import { Link, NavLink, useNavigate } from "react-router";
import { useContext } from "react";
import { UserContext } from "../../context/userContext";
import { endpoints } from "@/confing/endpoints";
import { toast, Toaster } from "sonner";
import { useMutation } from "@tanstack/react-query";

export default function Navbar() {
    const navigate = useNavigate();
    const { userLogoutHandler, username } = useContext(UserContext);
    const { mutate } = useMutation({
        mutationFn: async () => {
            await fetch(endpoints.logout);
        },
        onSuccess: () => {
            toast.success("User is logged out");
            userLogoutHandler();
            navigate("/");
        },
    });

    const logoutHandler = async () => {
        mutate(undefined);
    };

    return (
        <header className="fixed, top-0 w-full z-50 shadow-lg h-24 hidden md:flex">
            <Link
                to="/"
                className="nav-link-box  shrink-0 flex items-center justify-center px-4 lg:px-6 xl:px-8"
            >
                <img className="nav-img" src="/footprint.png" alt="" />
            </Link>
            <nav className=" header-links contents font-semibold text-base lg:text-lg">
                <ul className="flex items-center ml-4 xl:ml-8 mr-auto">
                    <li className="p-3 xl:p-6">
                        <NavLink
                            className={({ isActive }) =>
                                isActive ? "active" : ""
                            }
                            to="/"
                        >
                            <span>Home</span>
                        </NavLink>
                    </li>
                    <li className="p-3 xl:p-6">
                        <NavLink
                            className={({ isActive }) =>
                                isActive ? "active" : ""
                            }
                            to="/pets/catalog"
                        >
                            <span>Catalog</span>
                        </NavLink>
                    </li>
                    {username && (
                        <li className="p-3 xl:p-6">
                            <NavLink
                                className={({ isActive }) =>
                                    isActive ? "active" : ""
                                }
                                to="/pets/create"
                            >
                                <span>Create</span>
                            </NavLink>
                        </li>
                    )}
                    <li className="p-3 xl:p-6">
                        <NavLink
                            className={({ isActive }) =>
                                isActive ? "active" : ""
                            }
                            to="/about-us"
                        >
                            <span>About us</span>
                        </NavLink>
                    </li>
                </ul>
            </nav>

            <div className="header-links flex font-semibold items-center px-4 lg:px-6 xl:px-8">
                <ul className="flex items-center  xl:ml-8 ">
                    {!username && (
                        <li className="p-3 xl:p-6 ">
                            <Link to="/users/login">
                                <span>Login</span>
                            </Link>
                        </li>
                    )}
                    {!username && (
                        <li className="p-3 xl:p-6 ">
                            <Link to="/users/register">
                                <span>Register</span>
                            </Link>
                        </li>
                    )}
                    <li className="p-3 xl:p-6 text-green-700 hover:text-green-600 text-lg ">
                        <span className="text-black">Welcome </span>
                        <Link to="/users/profile">
                            <span className="text-xl color-green-700 ml-1">
                                {username ? username : "Guest"}
                            </span>
                        </Link>
                    </li>
                    {username && (
                        <li className="p-3 xl:p-6 ">
                            <Link to="" onClick={logoutHandler}>
                                <span>Logout</span>
                            </Link>
                        </li>
                    )}
                </ul>
            </div>

            <Toaster
                position="top-right"
                richColors
                toastOptions={{ style: { width: "fit-content" } }}
            />
        </header>
    );
}
