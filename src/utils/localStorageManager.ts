import type { User } from "@/types/user.interface";

export function setUserData(data: null | User) {
    localStorage.setItem("user", JSON.stringify(data));
}
export function getUserData() {
    const user = localStorage.getItem("user");
    return user ? JSON.parse(user) : null;
}
export function clearUserData() {
    return localStorage.removeItem("user");
}
