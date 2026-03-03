import { useEffect, useState } from "react";
import { endpoints } from "@/confing/endpoints";
import type { AllData, Post } from "@/types/post.type";
import { useReqData } from "./useRequestData";

export default function usePagination() {
    const [posts, setPosts] = useState<Post[]>([]);
    const [page, setPage] = useState(1);
    const [total, setTotal] = useState(0);
    const [limit, setLimit] = useState(4);

    const { data: pets, isLoading } = useReqData<AllData>(
        `${endpoints.getAll}?page=${page}&limit=${limit}`,
        ["allPosts", page],
    );

    //todo pagination in separate hook
    useEffect(() => {
        if (!pets || !pets.data) return;

        const { data, pagination } = pets;

        setPosts(data);
        setTotal(pagination.totalPages);
        setPage(pagination.page);
        setLimit(pagination.limit);
    }, [pets]);

    return { page, total, limit, posts, isLoading, setPage, setPosts };
}
