import React, { useContext, useState } from 'react'
import './Navbar.css'
import { Link } from 'react-router-dom'
import { ListImageContext } from '../../Context/ListImageContext'
const Navbar = ({setShowLogin}) => {
    const [menu,setmenu] = useState("Home")
    const {getTotalCartAmount} = useContext(ListImageContext)

 


  return (
    <div>
        <div className="navbar">
            <Link to='/'><img src= "../../src/assets/logo.png" className='logo' alt="" /></Link>
            <ul className="navbar-menu">
                <Link to='/' onClick={()=> setmenu("Home")} className= {menu=="Home"?"active":""}>Home</Link>
                <a href='#explore-menu' onClick={()=> setmenu("Menu")} className= {menu=="Menu"?"active":""}>Menu</a>
                <a href='#app-download' onClick={()=> setmenu("Mobile-App")} className= {menu=="Mobile-App"?"active":""}>Mobile-App</a>
                <a href='#footer' onClick={()=> setmenu("Contact Us")} className= {menu=="Contact Us"?"active":""}>Contact Us</a>
            </ul>
            <div className="navbar-right">
                <img src="../../src/assets/search_icon.png" alt="" />
                <div className="navbar-search-icon">
                    <Link to='/cart'><img src="../../src/assets/basket_icon.png" alt="" /></Link>
                    <div className={getTotalCartAmount()===0?"":"dot"}></div>
                </div>
                <button onClick={()=>setShowLogin(true)}>Sign In</button>
            </div>
        </div>
    </div>
  )
}

export default Navbar