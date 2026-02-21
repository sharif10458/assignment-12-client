import { useQuery } from "@tanstack/react-query";
import { useAuth } from "../context/AuthContext";

const useAdmin = () => {
  const { user } = useAuth();

  const { data: isAdmin = false } = useQuery({
    queryKey: ["isAdmin", user?.email],
    enabled: !!user?.email,
    queryFn: () => {
      const token = localStorage.getItem("token");
      return fetch(`https://assignment-12-server-wk0d.onrender.com/users/admin/${user.email}`, {
        headers: { authorization: `Bearer ${token}` }
      })
        .then(res => res.json())
        .then(data => data.admin);
    }
  });

  return isAdmin;
};

export default useAdmin;