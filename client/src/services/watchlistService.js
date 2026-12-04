// Hayes Meekins

import { API_URL } from "../config";
import { findOrCreateMovie } from "./movieService";

export async function getWatchlist() {
    const response = await fetch(`${API_URL}/api/watchlist`, {
        credentials: "include"
    });

    if (!response.ok) {
        throw new Error("Failed to load watchlist");
    }

    return await response.json();
}

export async function addToWatchlist(tmdbId) {
    const movie = await findOrCreateMovie(tmdbId);

    const response = await fetch(`${API_URL}/api/watchlist`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        credentials: "include",
        body: JSON.stringify({ movie: movie._id })
    });

    if (!response.ok) {
        throw new Error("Failed to add movie to watchlist");
    }

    return await response.json();
}

export async function removeFromWatchlist(movieId) {
    const response = await fetch(
        `${API_URL}/api/watchlist/${movieId}`,
        {
            method: "DELETE",
            credentials: "include"
        }
    );

    if (!response.ok) {
        throw new Error("Failed to remove movie from watchlist");
    }
}