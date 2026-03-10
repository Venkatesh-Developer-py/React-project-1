import React from "react";
import { Link, Outlet } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">

      <ul className="nav-menu">

        <li className="dropdown">
          Home

          <ul className="dropdown-menu">
            <li><Link to="/">Home 1</Link></li>
            <li><Link to="/home2">Home 2</Link></li>
          </ul>
        </li>

        <li className="dropdown">
          Pages

          <ul className="dropdown-menu">
            <li><Link to="/about">About</Link></li>
            <li><Link to="/blog">Blog</Link></li>
            <li><Link to="/booking">Booking</Link></li>
            <li><Link to="/faqus">FAQ</Link></li>
            <li><Link to="/team">Team</Link></li>
          </ul>
        </li>

       <li className="dropdown">
          Our Menu

          <ul className="dropdown-menu">
            <li><Link to="/menu1">Menu 1</Link></li>
            <li><Link to="/menu2">Menu 2</Link></li>
            <li><Link to="/menu3">Menu 3</Link></li>
          </ul>
        </li>
      </ul>


      <div className="nav-logo">
        Cakes&Bizza
      </div>


<ul className="nav-menu">

  <Link to='/blog'>Blog</Link>

  <li className="dropdown">
    Shop

    <ul className="dropdown-menu">
      <li><Link to="/cart">Cart</Link></li>
      <li><Link to="/checkout">Checkout</Link></li>
      <li><Link to="/login">Login</Link></li>
      <li><Link to="/ourservice">Our Services</Link></li>
      <li><Link to="/shopside">Shop Sidebar</Link></li>
    </ul>
  </li>

  <li className="dropdown">
    Contact

    <ul className="dropdown-menu">
      <li><Link to="/contact1">Contact 2</Link></li>
    </ul>
  </li>

</ul>


    </nav>
  );
}
