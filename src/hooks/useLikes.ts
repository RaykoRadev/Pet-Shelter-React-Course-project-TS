import type { Post } from "@/types/post.type";
import { useEffect, useReducer } from "react";
import likeReduser from "@/redusers/likeReduser";
import { endpoints } from "@/confing/endpoints";
import { useMutDataPost } from "./usePostsMuttation";
import { toast } from "sonner";

// type SendData = {
//     endpoint: string;
//     id: string;
//     body: { liked: string };
// };

export default function useLikes(userId: string, pet: Post) {
    const [isLiked, dispatchLikes] = useReducer(likeReduser, false);
    // const { request } = useRequest();

    const sendLike = useMutDataPost(
        endpoints.likes + pet?._id,
        "POST",
        {
            onSuccess: () => {
                toast.success(`${pet.name} was succssesfully liked`);
            },
        },
        ["details", pet?._id],
    );

    const sendDislike = useMutDataPost(
        endpoints.dislike + pet?._id,
        "POST",
        {
            onSuccess: () => {
                toast.success(`${pet.name} was succssesfully disliked`);
            },
        },
        ["details", pet?._id],
    );

    useEffect(() => {
        if (!pet?.liked) return;
        if (pet.liked) {
            dispatchLikes({
                type: "init",
                payload: { liked: pet.liked, userId },
            });
        }
    }, [pet?.liked, userId]);

    const likeHandler = async () => {
        if (!pet) return;
        if (isLiked) {
            const result = await sendDislike.mutateAsync({ liked: userId });

            dispatchLikes({
                type: "disLike",
                payload: {
                    liked: result.liked,
                    userId,
                },
            });
        } else {
            const result = await sendLike.mutateAsync({ liked: userId });

            dispatchLikes({
                type: "like",
                payload: {
                    liked: result.liked,
                    userId,
                },
            });
        }
    };

    const amountLikes = pet?.liked?.length;
    return { amountLikes, likeHandler, isLiked };
}
