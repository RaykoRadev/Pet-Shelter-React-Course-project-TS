type Payload = {
    type: "like" | "disLike" | "init";
    payload: { userId: string; liked: string[] };
};

export default function likeReduser(state: boolean, action: Payload) {
    const { liked, userId } = action.payload || {};

    switch (action.type) {
        case "init":
            return liked?.includes(userId);

        case "like":
            return true;

        case "disLike":
            return false;

        default:
            return state;
    }
}
