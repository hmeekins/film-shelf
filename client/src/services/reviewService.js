// Hayes Meekins

import { API_URL } from "../config";
import { findOrCreateMovie } from "./movieService";

export async function submitReview(tmdbId, rating, comment) {
    const movie = await findOrCreateMovie(Number(tmdbId));

    const response = await fetch(`${API_URL}/api/reviews`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        credentials: "include",
        body: JSON.stringify({
            movie: movie._id,
            rating,
            comment
        })
    });

    if (!response.ok) {
        const data = await response.json();

        throw new Error(data.message || "Failed to submit review");
    }

    return await response.json();
}