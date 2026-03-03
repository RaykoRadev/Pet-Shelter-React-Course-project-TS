import PetForm from "./PetForm";
import { endpoints } from "@/confing/endpoints";
import { useMutDataPost } from "@/hooks/usePostsMuttation";
import { useNavigate } from "react-router";
import { toast } from "sonner";

export default function CreatePage() {
    const navigate = useNavigate();

    // const { mutate } = useMUtData(endpoints.createOne, "POST", "/pets/catalog");
    const { mutate } = useMutDataPost(endpoints.createOne, "POST", {
        onSuccess: () => {
            toast.success("The post is succssesfully created!");
            navigate("/pets/catalog");
        },
        onError: (result) => {
            toast.error(result.message);
        },
    });

    return (
        <div className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8">
            <div className="sm:mx-auto sm:w-full sm:max-w-sm">
                <img
                    alt="Your Company"
                    src="/footprint.png"
                    className="mx-auto h-30 w-auto"
                />
                <h2 className="mt-4 text-center text-2xl/9 font-bold tracking-tight text-gray-900">
                    Create a post
                </h2>
            </div>

            <div className="mt-6 sm:mx-auto sm:w-full sm:max-w-sm">
                <PetForm onSubmit={mutate} petId={""} isEdit={false} />
            </div>
        </div>
    );
}
