import { useState } from "react";
import { UserContext } from "./userContext";

const getStoredUser = () => {
  const token = localStorage.getItem("token");
  const storedUser = localStorage.getItem("user");

  if (!token || !storedUser) {
    return null;
  }

  try {
    return JSON.parse(storedUser);
  } catch (err) {
    console.error("Failed to parse user from localStorage:", err);
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    return null;
  }
};

// Create a provider component
export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(getStoredUser);
  const loading = false;

  return (
    <UserContext.Provider value={{ user, setUser, loading }}>
      {children}
    </UserContext.Provider>
  );
};
