import  { createContext } from "react";
import { food_list } from "../assets/Homos";

export const ListImageContext = createContext();

const ListImageContextProvider = ({ children }) => {
  const ContextValue = {
    food_list,
  };

  return (
    <ListImageContext.Provider value={ContextValue}>
      {children}
    </ListImageContext.Provider>
  );
};

export default ListImageContextProvider
