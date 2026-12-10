import React from 'react'
import { IoMdCall } from "react-icons/io";
import { IoSearchSharp } from "react-icons/io5";
import { RiAccountPinBoxLine } from "react-icons/ri";
import { BsCart4 } from "react-icons/bs";
import "./Header.css"
const Header = () => {
  return (
    <>
      <div className="sub-header">
        <span>

          <IoMdCall />+977 9860359147
        </span>
        <span>
          Get best deals on Required Items  |  Shop Now
        </span>

      </div>


      <div className="header-outer">
<div className="logo">
  <img src="CYCLE FANCY.png" alt="logo" className='header-logo'/>
  <h1>CycleFancy</h1>
</div>
<div className="menu">
  <ul>
    <li>Category</li>
    <li>What's New</li>
    <li>Delivery</li>
  </ul>
</div>
<div className="search-outer">
  <input type="text" />
  <IoSearchSharp />

</div>
<div className="header-btn">
<span>

<RiAccountPinBoxLine />Account
</span>
<span>
  <BsCart4 />Cart
</span>

</div>


      </div>
    </>
  )
}

export default Header