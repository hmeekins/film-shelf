import { Navigate } from "react-router-dom";
import { useCurrentUser } from "../../hooks/useCurrentUser";

function ProtectedRoute({ children }) {
    const { user, loading } = useCurrentUser();

    if (loading) {
        return <p>Loading...</p>;
    }

    if (!user) {
        return <Navigate to="/auth?mode=signup" replace />;
    }

    return children;
}

export default ProtectedRoute;