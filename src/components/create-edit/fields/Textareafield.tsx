//! to be deleted

import type z from "zod";
import type { createEditSchema } from "@/shemas/create-edit.schema";
import type { UseFormRegister } from "react-hook-form";

type InitVal = z.infer<typeof createEditSchema>;
type Props = {
    name: string;
    label: string;
    register: UseFormRegister<InitVal>;
};

export default function TextareaField({ name, label, register }: Props) {
    return (
        <div>
            <div className="flex items-center justify-between">
                <label className="block text-sm/6 font-medium text-gray-900">
                    {label}
                </label>
            </div>
            <div className="mt-2">
                <textarea
                    {...register("name")}
                    id={name}
                    rows={4}
                    className="block w-full rounded-md bg-green-200/50 px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-400 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-green-700 sm:text-sm/6"
                ></textarea>
            </div>
        </div>
    );
}
