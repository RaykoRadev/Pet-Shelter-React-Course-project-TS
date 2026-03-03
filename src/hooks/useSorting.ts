import type { Post } from "@/types/post.type";
import {
    useState,
    type ChangeEvent,
    type Dispatch,
    type SetStateAction,
} from "react";

type Filters = {
    category: keyof Post | "";
    sorting: "ascendings" | "descending" | "";
};

export default function useSorting(
    posts: Post[],
    setPosts: Dispatch<SetStateAction<Post[]>>,
) {
    const [selectedFilters, setSelectedFilters] = useState<Filters>({
        category: "",
        sorting: "",
    });

    //showing the selected filter for sorting
    const handleFilterChange = (e: ChangeEvent<HTMLSelectElement>) => {
        if (!e) return;
        const { name, value } = e.target;
        setSelectedFilters((prev) => ({
            ...prev,
            [name]: name === "category" ? (value as keyof Post) : value,
        }));
    };

    const sortHendler = () => {
        const { category, sorting } = selectedFilters;
        if (!category) return;

        let sort = 1;
        if (sorting === "descending") {
            sort = -1;
        }

        const sorted: Post[] = posts.slice().sort((a, b) => {
            const aValue = a[category];
            const bValue = b[category];

            if (typeof aValue === "number" && typeof bValue === "number") {
                return (aValue - bValue) * sort;
            }
            if (typeof aValue === "string" && typeof bValue === "string") {
                return aValue.localeCompare(bValue) * sort;
            }
            return 0;
        });

        setPosts(sorted);
    };

    return { selectedFilters, sortHendler, handleFilterChange };
}
