// Hayes Meekins

import { useEffect, useState } from "react";
import { API_URL } from "../../config";
import { useNavigate } from "react-router-dom";
import { useCurrentUser } from "../../hooks/useCurrentUser";
import {
    getWatchlist,
    addToWatchlist,
    removeFromWatchlist
} from "../../services/watchlistService";
import Search from "../../components/Search/Search";
import MovieCard from "../../components/MovieCard/MovieCard";
import styles from "./Browse.module.css";
import Button from "../../components/Button/Button";

function Browse() {
    const [movies, setMovies] = useState([]);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [searchQuery, setSearchQuery] = useState("");
    const { user, loading: userLoading } = useCurrentUser();
    const [watchlist, setWatchlist] = useState([]);
    const [watchlistLoading, setWatchlistLoading] = useState(true);
    const [watchlistError, setWatchlistError] = useState("");

    const navigate = useNavigate();

    function handleSearch(query) {
        setPage(1);
        setSearchQuery(query);
    }

    useEffect(() => {
        const controller = new AbortController();

        async function fetchMovies() {
            setLoading(true);
            setError("");

            try {
                const endpoint = searchQuery
                    ? `${API_URL}/api/tmdb/search?query=${encodeURIComponent(searchQuery)}&page=${page}`
                    : `${API_URL}/api/tmdb/popular?page=${page}`;

                const response = await fetch(endpoint, {
                    signal: controller.signal
                });

                if (!response.ok) {
                    throw new Error("Failed to fetch movies");
                }

                const data = await response.json();

                setMovies(data.results ?? []);
                setTotalPages(data.total_pages ?? 1);
            } catch (err) {
                if (err.name !== "AbortError") {
                    setError(err.message);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        fetchMovies();

        return () => controller.abort();
    }, [page, searchQuery]);

    useEffect(() => {
        if (userLoading) {
            return;
        }

        let cancelled = false;

        setWatchlistLoading(true);
        setWatchlistError("");
        setWatchlist([]);

        async function loadWatchlist() {
            try {
                if (user) {
                    const data = await getWatchlist();

                    if (!cancelled) {
                        setWatchlist(data);
                    }
                }
            } catch (error) {
                if (!cancelled) {
                    setWatchlistError(error.message);
                }
            } finally {
                if (!cancelled) {
                    setWatchlistLoading(false);
                }
            }
        }

        loadWatchlist();

        return () => {
            cancelled = true;
        };
    }, [user, userLoading]);

    async function handleWatchlistChange(movie) {
        if (!user) {
            navigate("/auth?mode=signup");
            return;
        }

        const existingMovie = watchlist.find(
            item => item.tmdbId === movie.id
        );

        if (existingMovie) {
            await removeFromWatchlist(existingMovie._id);

            setWatchlist(prev =>
                prev.filter(item => item._id !== existingMovie._id)
            );
        } else {
            const entry = await addToWatchlist(movie.id);

            setWatchlist(prev => [
                ...prev,
                {
                    _id: entry.movie,
                    tmdbId: movie.id
                }
            ]);
        }
    }


    return (
        <section className={styles.browse}>
            <h1>Browse Movies</h1>
            <Search onSearch={handleSearch} />

            {loading && <p>Loading movies...</p>}
            {error && <p role="alert">{error}</p>}
            {watchlistError && <p role="alert">{watchlistError}</p>}
            {!loading && !error && (
                <>
                    <div className={styles.grid}>
                        {movies.map((movie) => (
                             <MovieCard 
                                key={movie.id} 
                                movie={movie} 
                                inWatchlist={watchlist.some(
                                    item => item.tmdbId === movie.id
                                )}
                                onWatchlistChange={
                                    userLoading || watchlistLoading || watchlistError
                                        ? undefined
                                        : handleWatchlistChange
                                }
                            />
                            
                        ))}
                    </div>

                    <div className={styles.pagination}>
                        <Button
                            disabled={page === 1}
                            onClick={() => setPage(prev => prev - 1)}
                        >
                            Previous
                        </Button>

                        <span>
                            Page {page} of {totalPages}
                        </span>

                        <Button 
                            disabled={page >= totalPages}
                            onClick={() => setPage(prev => prev + 1)}
                        >
                            Next
                        </Button>
                    </div>
                </>
            )}
        </section>
    );
}

export default Browse;
