import { createContext, useEffect, useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { getProfile } from "../services/profile.service";
import Loader from "../components/Loader/Loader";

export const ProfileContext = createContext();

export const ProfileProvider = ({ children }) => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [profileLoading, setProfileLoading] = useState(true);

  const fetchProfile = async () => {
    try {
      setProfileLoading(true);
      const response = await getProfile();
      setProfile(response?.data);
    } catch (error) {
      console.log(error);
    } finally {
      setProfileLoading(false);
    }
  }

  useEffect(() => {
    if (user) {
      fetchProfile();
    }
  }, [user]);


  return (
    <ProfileContext.Provider value={
      {
        profile,
        setProfile,
        fetchProfile,
        profileLoading,
        setProfileLoading
      }
    }
    >
      {children}
    </ProfileContext.Provider>
  );
}