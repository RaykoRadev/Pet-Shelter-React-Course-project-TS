export interface UserLogin {
    email: string;
    password: string;
}

export interface User extends UserLogin {
    username: string;
    _id: string;
}

export interface UserRegister extends UserLogin {
    username: string;
    rePassword: string;
}
