import type { ReactElement } from "react";
import Spinner from "../spinner/Spinner";
import { endpoints } from "@/confing/endpoints";
import HomePhotos from "./homePhotos/HomePhotos";
import { useReqData } from "@/hooks/useRequestData";
import type { THomePhotos } from "@/types/homePhotos.type";

export default function Home(): ReactElement {
    const { data: photos, isLoading } = useReqData<THomePhotos[]>(
        endpoints.homePotos,
        ["lastPosts"],
    );

    console.log(photos);

    if (isLoading) {
        return <Spinner />;
    }
    return (
        <div className="max-w-7xl mx-auto py-6 sm:px-6 sm:py-12 md:px-12 md:py-24">
            <div className="flex flex-col lg:flex-row gap-2">
                <div
                    className="w-full lg:w-1/3 py-1 px-5 prose"
                    data-aos="fade-up"
                    data-aos-duration={1000}
                    data-aos-delay={100}
                >
                    <h1 className="text-6xl font-semibold text-gray-700 leading-tight">
                        Paws & Furr Shelter
                    </h1>

                    <p className="text-2xl text-gray-600 font-light mt-8 leading-relaxed">
                        Welcome to Paws & Furr Shelter — a safe haven for
                        animals looking for a second chance. Our mission is to
                        rescue, rehabilitate, and rehome pets in need, giving
                        them the love and care they deserve. Whether you are
                        here to adopt or support our work, you are helping
                        change lives — one wagging tail and gentle purr at a
                        time.
                    </p>
                </div>
                <div className="w-full lg:w-2/3 py-1 px-10 grid relative">
                    {!photos ? (
                        <h5 className="mt-80 text-center text-3xl font-bold text-green-700 mb-6">
                            There is no any pets without home!
                        </h5>
                    ) : (
                        photos && <HomePhotos photos={photos} />
                    )}
                </div>
            </div>
        </div>
    );
}
