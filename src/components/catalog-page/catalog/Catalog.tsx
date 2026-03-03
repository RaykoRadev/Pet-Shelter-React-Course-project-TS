import type { Post } from "@/types/post.type";
import CatalogItem from "./catalog-item/CatalogItem";

type Props = {
    pets: Post[];
};

export default function Catalog({ pets }: Props) {
    return (
        <div className=" py-4 mt-28 mx-auto lg:max-w-6xl md:max-w-4xl max-w-xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 text-center mb-10">
                All our lovely friends
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 sm:gap-6 gap-4">
                {pets.map((pet: Post) => (
                    <CatalogItem key={pet._id} {...pet} />
                ))}
            </div>
        </div>
    );
}
