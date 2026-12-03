// Hayes Meekins

import { useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import { useCurrentUser } from "../../hooks/useCurrentUser";
import Button from "../Button/Button";
import styles from "./ReviewForm.module.css";

function ReviewForm({movieTitle, review = null, onClose, onSubmit, submitting, error}) {
    const { user, loading } = useCurrentUser();

    const [rating, setRating] = useState(review?.rating ?? 0);
    const [comment, setComment] = useState(review?.comment ?? "");
    
    const navigate = useNavigate();

    if (loading) {
        return null;
    }

    if (!user) {
        return <Navigate to="/auth?mode=signup" replace />;
    }

    async function handleSubmit(event) {
        event.preventDefault();

        await onSubmit({ rating, comment });
    }

    return (
        <div className={styles.overlay} onClick={onClose}>
            <div
                className={styles.panel}
                role="dialog"
                aria-modal="true"
                aria-labelledby="review-panel-title"
                onClick={(event) => event.stopPropagation()}
            >
                <div className={styles.header}>
                    <div>
                        <h2 id="review-panel-title">
                            {review ? "Edit Review" : "Write a Review"}
                        </h2>
                        <p>{movieTitle}</p>
                    </div>

                    <button
                        type="button"
                        className={styles.close}
                        onClick={onClose}
                        aria-label="Close review panel"
                    >
                        x
                    </button>
                </div>

                <form onSubmit={handleSubmit}>
                    <label>Your Rating</label>

                    <div className={styles.stars}>
                        {[1, 2, 3, 4, 5].map((star) => (
                            <button
                                key={star}
                                type="button"
                                className={
                                    star <= rating
                                        ? styles.selectedStar
                                        : styles.star
                                }
                                onClick={() => setRating(star)}
                                disabled={submitting}
                                aria-label={`${star} stars`}
                                aria-pressed={rating === star}
                            >
                                ★
                            </button>
                        ))}
                    </div>

                    <label htmlFor="review-comment">
                        Your Review
                    </label>

                    <textarea
                        id="review-comment"
                        value={comment}
                        onChange={(event) => setComment(event.target.value)}
                        placeholder="What did you think of this movie?"
                        maxLength={1000}
                        required
                        disabled={submitting}
                    />

                    {error && <p className={styles.error}>{error}</p>}

                    <div className={styles.actions}>
                        <Button
                            variant="secondary"
                            type="button"
                            onClick={onClose}
                            disabled={submitting}
                        >
                            Cancel
                        </Button>

                        <Button
                            type="submit"
                            disabled={
                                submitting ||
                                rating === 0 ||
                                !comment.trim()
                            }
                        >
                            {submitting ? "Saving..." : review ? "Save Changes" : "Submit Review"}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default ReviewForm;
