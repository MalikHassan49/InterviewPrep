import { createContext, useState, useEffect } from "react";
import { getCurrentUser } from "../services/auth.service";
import Loader from "../components/Loader/Loader";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchCurrentUser = async () => {
    try {
      const response = await getCurrentUser();
      setUser(response.data.data);
    } catch (error) {
      console.log("Current user error: ", error);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    fetchCurrentUser();
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <AuthContext.Provider value={
      {
        user,
        setUser,
        loading,
        setLoading,
        fetchCurrentUser
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}