import z from "zod";
import { Link, useNavigate } from "react-router";
import { useContext } from "react";
import { UserContext } from "../../context/userContext";
import { registerSchema } from "@/shemas/register.schema";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { endpoints } from "@/confing/endpoints";
import { toast } from "sonner";
import { useMutDataUser } from "@/hooks/useUserMuttation";

type FormFields = z.infer<typeof registerSchema>;

export default function Register() {
    const { userLoginHandler } = useContext(UserContext);
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: { isSubmitting },
    } = useForm<FormFields>({ resolver: zodResolver(registerSchema) });

    const { mutate } = useMutDataUser(endpoints.register, "POST", {
        onSuccess: (resData) => {
            userLoginHandler(resData);
            toast.success(`${resData.username} is registered in succssesfull`);
            navigate("/");
        },
        onError: (err) => {
            toast.error(err.message);
        },
    });

    const submitAction: SubmitHandler<FormFields> = (values) => {
        if (values.password !== values.rePassword) {
            toast.error("Passwords missmatch");
            throw new Error("Passwords missmatch");
        }
        mutate(values);
    };

    return (
        <div className="flex min-h-full flex-col justify-center px-6 py-1 lg:px-8">
            <div className="sm:mx-auto sm:w-full sm:max-w-sm">
                <img
                    alt="Your Company"
                    src="/footprint.png"
                    className="mx-auto h-30 w-auto"
                />
                <h2 className="mt-1 text-center text-2xl/9 font-bold tracking-tight text-gray-900">
                    Register your account
                </h2>
            </div>

            <div className="mt-5 sm:mx-auto sm:w-full sm:max-w-sm">
                <form
                    onSubmit={handleSubmit(submitAction)}
                    className="space-y-6"
                >
                    <div>
                        <label
                            htmlFor="email"
                            className="block text-sm/6 font-medium text-gray-900"
                        >
                            Email address
                        </label>
                        <div className="mt-2">
                            <input
                                {...register("email")}
                                id="email"
                                name="email"
                                type="email"
                                required
                                autoComplete="email"
                                className="block w-full rounded-md bg-green-200/50 px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-400 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-green-700 sm:text-sm/6"
                            />
                        </div>
                    </div>

                    <div>
                        <label
                            htmlFor="username"
                            className="block text-sm/6 font-medium text-gray-900"
                        >
                            Username
                        </label>
                        <div className="mt-2">
                            <input
                                {...register("username")}
                                id="username"
                                name="username"
                                type="text"
                                required
                                autoComplete="username"
                                className="block w-full rounded-md bg-green-200/50 px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-400 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-green-700 sm:text-sm/6"
                            />
                        </div>
                    </div>

                    <div>
                        <div className="flex items-center justify-between">
                            <label
                                htmlFor="password"
                                className="block text-sm/6 font-medium text-gray-900"
                            >
                                Password
                            </label>
                        </div>
                        <div className="mt-2">
                            <input
                                {...register("password")}
                                id="password"
                                name="password"
                                type="password"
                                required
                                autoComplete="current-password"
                                className="block w-full rounded-md bg-green-200/50 px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-400 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-green-700 sm:text-sm/6"
                            />
                        </div>
                    </div>

                    <div>
                        <div className="flex items-center justify-between">
                            <label
                                htmlFor="rePassword"
                                className="block text-sm/6 font-medium text-gray-900"
                            >
                                Reapeat Password
                            </label>
                        </div>
                        <div className="mt-2">
                            <input
                                {...register("rePassword")}
                                id="rePassword"
                                name="rePassword"
                                type="password"
                                required
                                autoComplete="current-password"
                                className="block w-full rounded-md bg-green-200/50 px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-400 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-green-700 sm:text-sm/6"
                            />
                        </div>
                    </div>

                    <div>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="flex w-full justify-center rounded-md bg-green-700 px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs hover:bg-green-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600"
                        >
                            Sign in
                        </button>
                    </div>
                </form>

                <p className="mt-2 mb-10 text-center text-sm/6 text-gray-500">
                    Not a member?{" "}
                    <Link
                        to="/users/login"
                        className="font-semibold text-green-700 hover:text-green-600"
                    >
                        Login
                    </Link>
                </p>
            </div>
        </div>
    );
}
