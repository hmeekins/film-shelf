// Hayes Meekins

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../../config";
import { useCurrentUser } from "../../hooks/useCurrentUser";
import TextInput from "../TextInput/TextInput";
import Button from "../Button/Button";
import styles from "./AuthForm.module.css";
import deleteStyles from "./DeleteAccountForm.module.css";

function DeleteAccountForm({ onClose }) {
    const { user, setUser } = useCurrentUser();
    const navigate = useNavigate();

    const [form, setForm] = useState({
        username: "",
        password: ""
    });

    const [usernameError, setUsernameError] = useState("");
    const [passwordError, setPasswordError] = useState("");
    const [serverError, setServerError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    function handleChange(e) {
        const { name, value } = e.target;
        setForm({ ...form, [name]: value });
    }

    async function handleSubmit(e) {
        e.preventDefault();

        let error = false;

        setUsernameError("");
        setPasswordError("");
        setServerError("");

        if (form.username.trim().toLowerCase() !== user.username) {
            setUsernameError("Username does not match");
            error = true;
        }

        if (!form.password) {
            setPasswordError("Enter your current password");
            error = true;
        }

        if (error) {
            return;
        }

        try {
            setSubmitting(true);

            const response = await fetch(`${API_URL}/api/auth/account`, {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "include",
                body: JSON.stringify({
                    username: form.username.trim(),
                    password: form.password
                })
            });

            if (!response.ok) {
                const data = await response.json();

                const message = data.message ||
                    data.error ||
                    "Unable to delete account";

                if (message === "Password is incorrect") {
                    setPasswordError(message);
                } else if (message === "Username does not match") {
                    setUsernameError(message);
                } else {
                    setServerError(message);
                }

                return;
            }

            setUser(null);
            onClose();
            navigate("/", { replace: true });

        } catch (error) {
            setServerError("Unable to connect to the server");
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <div className={deleteStyles.overlay}>
            <div
                className={`${styles.auth} ${deleteStyles.modal}`}
                role="dialog"
                aria-modal="true"
                aria-labelledby="deleteAccountTitle"
            >
                <h2 id="deleteAccountTitle">Delete Account</h2>

                <p className={deleteStyles.warning}>
                    Are you sure you want to delete your account?
                    This action is permanent and cannot be undone.
                </p>

                <form
                    className={styles.form}
                    onSubmit={handleSubmit}
                >
                    <div className={styles.formElement}>
                        <label htmlFor="deleteUsername">
                            Confirm Username
                        </label>

                        <TextInput
                            id="deleteUsername"
                            name="username"
                            value={form.username}
                            onChange={handleChange}
                            placeholder="Enter your username"
                        />

                        {usernameError && (
                            <p className={styles.error}>
                                {usernameError}
                            </p>
                        )}
                    </div>

                    <div className={styles.formElement}>
                        <label htmlFor="deletePassword">
                            Current Password
                        </label>

                        <TextInput
                            id="deletePassword"
                            name="password"
                            type="password"
                            value={form.password}
                            onChange={handleChange}
                            placeholder="Enter your password"
                        />

                        {passwordError && (
                            <p className={styles.error}>
                                {passwordError}
                            </p>
                        )}
                    </div>

                    <button
                        type="submit"
                        className={deleteStyles.deleteButton}
                        disabled={submitting}
                    >
                        {submitting
                            ? "Deleting Account..."
                            : "Delete Account"}
                    </button>

                    {serverError && (
                        <p className={styles.serverError}>
                            {serverError}
                        </p>
                    )}
                </form>

                <p className={styles.switchInfo}>
                    <button
                        type="button"
                        className={styles.switchButton}
                        onClick={onClose}
                        disabled={submitting}
                    >
                        Cancel
                    </button>
                </p>
            </div>
        </div>
    );
}

export default DeleteAccountForm;