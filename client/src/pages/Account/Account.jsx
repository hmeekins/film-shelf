// Hayes Meekins

import { useCurrentUser } from "../../hooks/useCurrentUser";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import DeleteAccountForm from "../../components/AuthForms/DeleteAccountForm";
import ProfilePictureUpload from "../../components/ProfilePictureUpload/ProfilePictureUpload";
import Button from "../../components/Button/Button";
import styles from "./Account.module.css";

function Account() {
    const { user, loading, logout } = useCurrentUser();
    const navigate = useNavigate();

    const [showDeleteForm, setShowDeleteForm] = useState(false);
    const [logoutError, setLogoutError] = useState("");
    const [loggingOut, setLoggingOut] = useState(false);

    if (loading) {
        return <p>Loading account...</p>;
    }

    if (!user) {
        return <p>Please log in to view your account.</p>;
    }

    async function handleLogout() {
        setLogoutError("");

        try {
            setLoggingOut(true);

            await logout();

            navigate("/", { replace: true });

        } catch (error) {
            setLogoutError("Unable to log out");
        } finally {
            setLoggingOut(false);
        }
    }

    return (
        <div className={styles.account}>
            <div className={styles.profileSection}>
                <div className={styles.profileHeader}>
                    <ProfilePictureUpload user={user} size={140} />

                    <div className={styles.profileInfo}>
                        <h1>{user.username}</h1>
                        <p>FilmShelf Member</p>
                    </div>

                    <Button
                        onClick={handleLogout}
                        disabled={loggingOut}
                    >
                        {loggingOut ? "Logging Out..." : "Log Out"}
                    </Button>
                    {logoutError && (
                        <p className={styles.error}>
                            {logoutError}
                        </p>
                    )}
                </div>

                <div className={styles.accountInfo}>
                    <h2>Account Information</h2>

                    <div className={styles.infoRow}>
                        <span>Username</span>
                        <p>{user.username}</p>
                    </div>

                    <div className={styles.infoRow}>
                        <span>Email</span>
                        <p>{user.email}</p>
                    </div>

                    <div className={styles.accountActions}>
                        <Button to="/account/change-password"> Change Password </Button>

                        <button
                            type="button"
                            className={styles.deleteButton}
                            onClick={() => setShowDeleteForm(true)}
                        >
                            Delete Account
                        </button>
                    </div>
                </div>
            </div>

            {showDeleteForm && (
                <DeleteAccountForm
                    onClose={() => setShowDeleteForm(false)}
                />
            )}
        </div>
    );
}

export default Account;