// Hayes Meekins

import { useEffect, useState } from "react";
import {
    getWatchlist,
    removeFromWatchlist
} from "../../services/watchlistService";
import MovieCard from "../../components/MovieCard/MovieCard";
import Button from "../../components/Button/Button";
import styles from "./Watchlist.module.css";

function Watchlist() {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function loadWatchlist() {
            try {
                const data = await getWatchlist();
                setMovies(data);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }

        loadWatchlist();
    }, []);

    async function handleRemove(movie) {
        await removeFromWatchlist(movie._id);

        setMovies(prev =>
            prev.filter(item => item._id !== movie._id)
        );
    }

    return (
        <section className={styles.watchlist}>
            <h1>My Watchlist</h1>

            {loading && <p>Loading watchlist...</p>}
            {error && <p role="alert">{error}</p>}

            {!loading && !error && (
                <>
                    {movies.length === 0 ? (
                        <div className={styles.empty}>
                            <p>Your watchlist is empty.</p>
                            <Button to="/browse">
                                Browse Movies
                            </Button>
                        </div>
                    ) : (
                        <div className={styles.grid}>
                            {movies.map(movie => (
                                <MovieCard
                                    key={movie._id}
                                    movie={movie}
                                    inWatchlist={true}
                                    onWatchlistChange={handleRemove}
                                />
                            ))}
                        </div>
                    )}
                </>
            )}
        </section>
    );
}

export default Watchlist;