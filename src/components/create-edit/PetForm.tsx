import usePetForm from "@/hooks/usePetForm";
import ImageUpload from "./fields/ImageUpload";

type Props = {
    petId: string;
    isEdit: boolean;
    onSubmit: (data: any) => void;
};

export default function PetForm({ petId, isEdit, onSubmit }: Props) {
    const { register, handleSubmit, formState, isLoading, setValue } =
        usePetForm({
            petId,
            isEdit,
        });

    if (isEdit && isLoading) return;
    return (
        <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
            {/* name */}
            <div>
                <label
                    htmlFor="name"
                    className="block text-sm/6 font-medium text-gray-900"
                >
                    Name
                </label>
                <div className="mt-2">
                    <input
                        {...register("name")}
                        id="name"
                        type="text"
                        autoComplete="name"
                        className="block w-full rounded-md bg-green-200/50 px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-400 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-green-700 sm:text-sm/6"
                    />
                </div>
                {formState.errors.name && (
                    <p className="text-red-700 text-sm font-semibold">
                        {formState.errors.name.message}
                    </p>
                )}
            </div>

            {/* species */}
            <div>
                <label
                    htmlFor="species"
                    className="block text-sm/6 font-medium text-gray-900"
                >
                    Species
                </label>
                <div className="mt-2">
                    <input
                        {...register("species")}
                        id="species"
                        type="text"
                        autoComplete="species"
                        className="block w-full rounded-md bg-green-200/50 px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-400 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-green-700 sm:text-sm/6"
                    />
                    {formState.errors.species && (
                        <p className="text-red-700 text-sm font-semibold">
                            {formState.errors.species.message}
                        </p>
                    )}
                </div>
            </div>

            {/* breed */}
            <div>
                <label
                    htmlFor="breed"
                    className="block text-sm/6 font-medium text-gray-900"
                >
                    Breed
                </label>
                <div className="mt-2">
                    <input
                        {...register("breed")}
                        id="breed"
                        type="text"
                        autoComplete="breed"
                        className="block w-full rounded-md bg-green-200/50 px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-400 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-green-700 sm:text-sm/6"
                    />
                    {formState.errors.breed && (
                        <p className="text-red-700 text-sm font-semibold">
                            {formState.errors.breed.message}
                        </p>
                    )}
                </div>
            </div>

            {/* age */}
            <div>
                <label
                    htmlFor="age"
                    className="block text-sm/6 font-medium text-gray-900"
                >
                    Age
                </label>
                <div className="mt-2">
                    <input
                        {...register("age", { valueAsNumber: true })}
                        id="age"
                        type="number"
                        className="block w-full rounded-md bg-green-200/50 px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-400 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-green-700 sm:text-sm/6"
                    />
                    {formState.errors.age && (
                        <p className="text-red-700 text-sm font-semibold">
                            {formState.errors.age.message}
                        </p>
                    )}
                </div>
            </div>

            <ImageUpload
                // isEdit={isEdit}
                // imgLink={imgLink}
                // setImgLink={setImgLink}
                register={register}
                errors={formState.errors}
                // uploadPhoto={uploadPhoto}
                setValue={setValue}
                // value={data?.imageUrl}
            />

            {/* description */}
            <div>
                <label
                    htmlFor="description"
                    className="block text-sm/6 font-medium text-gray-900"
                >
                    Description
                </label>
                <div className="mt-2">
                    <textarea
                        {...register("description")}
                        id="description"
                        rows={4}
                        autoComplete="description"
                        className="block w-full rounded-md bg-green-200/50 px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-400 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-green-700 sm:text-sm/6"
                    ></textarea>
                    {formState.errors.description && (
                        <p className="text-red-700 text-sm font-semibold">
                            {formState.errors.description.message}
                        </p>
                    )}
                </div>
            </div>

            <div>
                <button
                    type="submit"
                    disabled={formState.isSubmitting}
                    className="flex w-full justify-center rounded-md bg-green-700 px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs hover:bg-green-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                >
                    {isEdit ? "Edit" : "Create"}
                </button>
            </div>
        </form>
    );
}
