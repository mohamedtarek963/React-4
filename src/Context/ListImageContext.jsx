import  { createContext, useEffect, useState } from "react";
import { food_list } from "../assets/Homos";

export const ListImageContext = createContext(null);

const ListImageContextProvider = (props) => {



const [cartItems,setCartItems] = useState({})

const addToCart = (itemId) =>{
      if(!cartItems[itemId]){
          setCartItems((prev)=>({...prev,[itemId]:1}))
      }
      else{
        setCartItems((prev)=>({...prev,[itemId]:prev[itemId]+1}))
      }
}
const removeFromCart = (itemId) =>{
  setCartItems((prev)=>({...prev,[itemId]:prev[itemId]-1}))
}

const getTotalCartAmount = () => {
let totalAmount = 0;
for(const item in cartItems)
  {
    if(cartItems[item]>0){
      let iteminfo = food_list.find((product)=>product._id === item);
      totalAmount += iteminfo.price*cartItems[item];
    }
  }
      return totalAmount
}


  const ContextValue = {
    food_list,
    cartItems,
    setCartItems,
    addToCart,
    removeFromCart,
    getTotalCartAmount
  };

  return (
    <ListImageContext.Provider value={ContextValue}>
      {props.children}
    </ListImageContext.Provider>
  );
};

export default ListImageContextProvider
