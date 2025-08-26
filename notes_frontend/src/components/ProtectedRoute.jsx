import { useState, useEffect } from "react";
import { jwtDecode } from "jwt-decode";
import { Navigate } from "react-router-dom";
import api from "../api";
import { ACCESS_TOKEN, REFRESH_TOKEN } from "../constants";

function ProtectedRoute({ children }) {
  const [IsAuthorized, SetIsAuthorised] = useState(null);

  useEffect(() => {
    auth().catch(() => SetIsAuthorised(false));
  }, []);

  const refreshtoken = async () => {
    const refreshToken = localStorage.getItem(REFRESH_TOKEN);

    try {
      const res = await api.post("api/token/refresh/", {
        refresh: refreshToken,
      });
      if (res.status === 200) {
        localStorage.setItem(ACCESS_TOKEN, res.data.access);
        SetIsAuthorised(true);
      } else {
        SetIsAuthorised(false);
      }
    } catch (error) {
      console.log(error);
      SetIsAuthorised(false);
    }
  };

  const auth = async () => {
    const AccessToken = localStorage.getItem(ACCESS_TOKEN);

    if (!AccessToken) {
      SetIsAuthorised(false);
      return;
    }
    const decoded = jwtDecode(AccessToken);
    const exp = decoded.exp;
    const now = Date.now() / 1000;

    if (now > exp) {
      await refreshtoken();
    } else {
      SetIsAuthorised(true);
    }
  };

  if (IsAuthorized == null) {
    return <div>Loading...</div>;
  }

  return IsAuthorized ? children : <Navigate to="/login" />;
}

export default ProtectedRoute;
