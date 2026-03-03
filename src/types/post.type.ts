import type { User } from "./user.interface";

export type CatalogItem = {
    _id: string;
    name: string;
    breed: string;
    species: string;
    age: number;
    imageUrl: string;
};

export type Post = CatalogItem & {
    description: string;
    liked: string[];
    author: Omit<User, "password">;
    createdAt: Date;
    updatedAt: Date;
};

export type PetFormValues = Omit<CatalogItem, "_id"> &
    Pick<Post, "description">;

export type Pagination = {
    limit: number;
    page: number;
    total: number;
    totalPages: number;
};

export type AllData = {
    data: Post[];
    pagination: Pagination;
};
