// Hayes Meekins

import ChangePasswordForm from "../../components/AuthForms/ChangePasswordForm";
import styles from "../Auth/Auth.module.css";

function ChangePassword() {
    return (
        <div className={styles.form}>
            <ChangePasswordForm />
        </div>
    );
}

export default ChangePassword;