// Hayes Meekins

import { API_URL } from "../config";

export async function findOrCreateMovie(tmdbId) {
    const response = await fetch(`${API_URL}/api/movies`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        credentials: "include",
        body: JSON.stringify({ tmdbId })
    });

    if (!response.ok) {
        throw new Error("Failed to find or create movie");
    }

    return await response.json();
}