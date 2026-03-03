import { z } from "zod";

export const LoginSchema = z.object({
    email: z.email(),
    password: z
        .string()
        .min(5, { message: "Password has to be at least 6 characters!" }),
});
