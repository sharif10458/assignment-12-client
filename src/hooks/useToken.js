import { useEffect } from "react";
import { useAuth } from "../context/AuthContext";

const useToken = () => {
  const { user } = useAuth();

  useEffect(() => {
    if (user?.email) {
      fetch("http://localhost:5000/jwt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: user.email })
      })
        .then(res => res.json())
        .then(data => {
          if (data.token) {
            localStorage.setItem("token", data.token);
          }
        });
    } else {
      localStorage.removeItem("token");
    }
  }, [user]);
};

export default useToken;