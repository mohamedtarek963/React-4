import React, { useContext } from 'react'
import './FoodDisplay.css'
import { ListImageContext } from '../../Context/ListImageContext'
const FoodDisplay = ({category}) => {
    
    const {food_list} = useContext(ListImageContext)
   console.log(food_list``);
   
  return (
    <div className='food-display' id='food-display'>
        <h2>Top dishes near you</h2>
    </div>
  )
}

export default FoodDisplay