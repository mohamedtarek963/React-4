import React, { useState } from 'react'
import './Navbar.css'
const Navbar = () => {
    const [menu,setmenu] = useState("Home")
 


  return (
    <div>
        <div className="navbar">
            <img src= "../../src/assets/logo.png" className='logo' alt="" />
            <ul className="navbar-menu">
                <li onClick={()=> setmenu("Home")} className= {menu=="Home"?"active":""}>Home</li>
                <li onClick={()=> setmenu("Menu")} className= {menu=="Menu"?"active":""}>Menu</li>
                <li onClick={()=> setmenu("Mobile-App")} className= {menu=="Mobile-App"?"active":""}>Mobile-App</li>
                <li onClick={()=> setmenu("Contact Us")} className= {menu=="Contact Us"?"active":""}>Contact Us</li>
            </ul>
            <div className="navbar-right">
                <img src="../../src/assets/search_icon.png" alt="" />
                <div className="navbar-search-icon">
                    <img src="../../src/assets/basket_icon.png" alt="" />
                    <div className="dot"></div>
                </div>
                <button>Sign In</button>
            </div>
        </div>
    </div>
  )
}

export default Navbar