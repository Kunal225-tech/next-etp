"use client";
import { useOptimistic, useTransition } from "react"
export default function Like() {
    const [likes, setLikes] = useOptimistic(10);
    const [isPending, startTransition] = useTransition();
    function handleLike() {
        startTransition(async () => {
            setLikes(prev => prev + 1);
            await new Promise(resolve =>
                setTimeout(resolve, 2000)
            );
        });
    }

    return (
        <button onClick={handleLike}>
            Likes: {likes}
        </button>
    );
}