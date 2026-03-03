import { z } from "zod";

export const registerSchema = z.object({
    email: z.email(),
    password: z
        .string()
        .min(5, { message: "Password has to be at least 6 characters!" }),
    username: z
        .string()
        .min(3, { message: "Password has to be at least 3 characters!" }),
    rePassword: z.string(),
});
