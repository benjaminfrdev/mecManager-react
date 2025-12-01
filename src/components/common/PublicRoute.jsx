import React from "react";
import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

const PublicRoute = ({ children }) => {
    const token = useSelector((state) => state.auth.token);

    if (token) {
        // Redirect to dashboard if already authenticated
        return <Navigate to="/dashboard" replace />;
    }

    return children;
};

export default PublicRoute;
