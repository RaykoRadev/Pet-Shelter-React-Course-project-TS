import { z } from "zod";

export const createEditSchema = z.object({
    name: z
        .string()
        .min(3, { message: "Name has to be at least 3 characters!" }),
    species: z
        .string()
        .min(3, { message: "Spieces has to be at least 3 characters!" }),
    breed: z
        .string()
        .min(3, { message: "Breed has to be at least 3 characters!" }),
    age: z
        .number()
        .refine((val) => !Number.isNaN(val), {
            message: "Age must be a number",
        })
        .int({ message: "Age must be a whole number" })
        .gt(0, { message: "Age must be a positive integer" }),
    imageUrl: z.string({ message: "Image url is required" }),
    description: z
        .string()
        .min(10, { message: "Description has to be at least 10 characters!" }),
});
