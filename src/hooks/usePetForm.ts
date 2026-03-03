import type z from "zod";
import { createEditSchema } from "@/shemas/create-edit.schema";
import type { Post } from "@/types/post.type";
import { useEffect } from "react";
import { endpoints } from "@/confing/endpoints";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useReqData } from "./useRequestData";

type Props = {
    petId: string;
    isEdit: boolean;
};

export default function usePetForm({ petId, isEdit }: Props) {
    const form = useForm<z.infer<typeof createEditSchema>>({
        resolver: zodResolver(createEditSchema),
        defaultValues: {
            name: "",
            species: "",
            breed: "",
            age: 0,
            description: "",
            imageUrl: "",
        },
    });

    const { data, isLoading } = useReqData<Post>(endpoints.getOne + petId, [
        "singlePost",
        petId,
    ]);

    useEffect(() => {
        if (!data) return;

        form.reset({
            name: data.name,
            species: data.species,
            breed: data.breed,
            age: data.age,
            description: data.description,
            imageUrl: data.imageUrl,
        });
    }, [data, form]);

    return { ...form, isLoading };
}
