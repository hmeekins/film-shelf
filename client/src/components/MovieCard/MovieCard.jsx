// Hayes Meekins

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { submitReview } from "../../services/reviewService";
import ReviewPanel from "../ReviewForm/ReviewForm";
import Button from "../Button/Button";
import styles from "./MovieCard.module.css";

function MovieCard({ movie, inWatchlist = false, onWatchlistChange }) {
    const [showReviewPanel, setShowReviewPanel] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [reviewError, setReviewError] = useState("");
    const [watchlistSubmitting, setWatchlistSubmitting] = useState(false);
    const [watchlistError, setWatchlistError] = useState("");

    const navigate = useNavigate();

    const tmdbId = movie.tmdbId ?? movie.id;
    const posterPath = movie.posterPath ?? movie.poster_path;

    async function handleWatchlist() {
        setWatchlistSubmitting(true);
        setWatchlistError("");

        try {
            await onWatchlistChange(movie);
        } catch (error) {
            setWatchlistError(error.message);
        } finally {
            setWatchlistSubmitting(false);
        }
    }

    async function handleReviewSubmit({ rating, comment }) {
        setSubmitting(true);
        setReviewError("");

        try {
            await submitReview(tmdbId, rating, comment);
            setShowReviewPanel(false);
        } catch (error) {
            setReviewError(error.message);
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <article className={styles.movie}>
            <div className={styles.poster}>
                {posterPath ? (
                    <img
                        src={`https://image.tmdb.org/t/p/w500${posterPath}`}
                        alt={movie.title}
                        loading="lazy"
                    />
                ) : (
                    <div className={styles.placeholder}>
                        No Poster
                    </div>
                )}

                <div className={styles.overlay}>
                    <Button onClick={() => navigate(`/movies/tmdb/${tmdbId}`)}>
                        Details
                    </Button>

                    <Button onClick={() => {
                        setReviewError("");
                        setShowReviewPanel(true);
                    }}>
                        Review
                    </Button>

                    <Button
                        onClick={handleWatchlist}
                        disabled={watchlistSubmitting || !onWatchlistChange}
                        aria-pressed={inWatchlist}
                    >
                        {inWatchlist
                            ? "Remove from Watchlist"
                            : "Add to Watchlist"}
                    </Button>
                </div>
            </div>

            <h3>{movie.title}</h3>

            {watchlistError && (
                <p role="alert">{watchlistError}</p>
            )}

            {showReviewPanel && (
                <ReviewPanel
                    movieTitle={movie.title}
                    onClose={() => setShowReviewPanel(false)}
                    onSubmit={handleReviewSubmit}
                    submitting={submitting}
                    error={reviewError}
                />
            )}
        </article>
    );
}

export default MovieCard;