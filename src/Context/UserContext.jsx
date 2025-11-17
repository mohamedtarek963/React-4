import { createContext, useState } from "react";

export const UserContext = createContext();

const UserContextProvider = ({ children }) => {

  const [user, setUser] = useState(null);

  const login = (userData) => {
    setUser(userData);
  };

  const logout = () => {
    setUser(null);
  };

  const ContextValue = {
    user,
    login,
    logout,
  };

  return (
    <UserContext.Provider value={ContextValue}>
      {children}
    </UserContext.Provider>
  );
};

export default UserContextProvider