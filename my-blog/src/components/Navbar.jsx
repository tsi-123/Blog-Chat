import React, { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { FaFacebook, FaXmark } from 'react-icons/fa6';
import { FaInstagram } from 'react-icons/fa6';
import { FaSquareTwitter } from 'react-icons/fa6';
import { FaBars } from 'react-icons/fa6';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const[isMenuOpen, setIsMenuOpen]= useState(false);
    const { user, logout } = useAuth();

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    }

    const navItems = [
         {path: "/Home", link: "Home"},
        {path: "/Life", link: "Life"},
        {path: "/Tech", link: "Tech"},
        {path: "/Games", link: "Games"},
        {path: "/Science", link: "Science"},
        {path: "/Entertaiment", link: "Entertaiment"},
       
       ]

  return (
    <header className="bg-black text-white">
        <nav className="px-4 py-4 max-w-7xl mx-auto flex  justify-between items-center ">
            <a href="/" className="text-xl font-bold text-white">Unfilterd<span className="text-orange-500">DK</span></a>
        

        <ul className="hidden md:flex gap-12 text-lg items-center">
            {
                navItems.map(({path, link}) => <li className="text-white" key={path}>
                    <NavLink to={path}>{link}</NavLink>
                </li>)
            }
        </ul>
        <div className="text-white hidden lg:flex gap-4 items-center">           
            <a href="/" className="hover:text-orange-500"><FaFacebook/></a>
            <a href="/" className="hover:text-orange-500"><FaInstagram/></a>
            <a href="/" className="hover:text-orange-500"><FaSquareTwitter/></a>
            
            {user ? (
              <div className="flex gap-4 items-center">
                {user.isAdmin && (
                  <Link 
                    to="/admin" 
                    className="bg-orange-500 border border-orange-500 px-3 py-1.5 font-medium rounded hover:bg-transparent hover:text-orange-500 transition-all duration-200 cursor-pointer text-sm"
                  >
                    Admin Panel
                  </Link>
                )}
                <Link to="/Profile" className="hover:text-orange-500 font-semibold">
                  Hi, {user.username}
                </Link>
                <button 
                  onClick={logout} 
                  className="bg-red-500 px-4 py-2 font-medium rounded hover:bg-white hover:text-red-500 transition-all duration-200 cursor-pointer text-sm"
                >
                  Log out
                </button>
              </div>
            ) : (
              <div className="flex gap-3">
                <Link to="/Login">
                  <button className="bg-orange-500 px-6 py-2 font-medium rounded hover:bg-white hover:text-orange-500 transition-all duration-200 cursor-pointer">
                    Log in
                  </button>
                </Link>
                <Link to="/Register">
                  <button className="bg-transparent border border-white px-6 py-2 font-medium rounded hover:bg-white hover:text-black transition-all duration-200 cursor-pointer">
                    Sign up
                  </button>
                </Link>
              </div>
            )}
        </div>

        <div className="md:hidden">
            <button onClick={toggleMenu} className="cursor-pointer">
                {
                    isMenuOpen ? <FaXmark className="text-white w-5 h-5"/> : <FaBars className="text-white w-5 h-5" />
                }
            </button>
        </div>
        </nav> 

        <div>
           <ul className={`md:hidden gap-12 text-lg items-center space-y-4 px-4 py-6 mt-14 bg-white ${isMenuOpen ? "fixed top-0 left-0 w-full transition-all ease-out z-50" : "hidden" }`}>
                 {
                     navItems.map(({path, link}) => <li className="text-black" key={path}>
                         <NavLink to={path} onClick={() => setIsMenuOpen(false)}>{link}</NavLink>
                     </li>)
                 }
                 {user ? (
                   <>
                     {user.isAdmin && (
                       <li className="text-orange-500 font-semibold border-t pt-4">
                         <NavLink to="/admin" onClick={() => setIsMenuOpen(false)}>Admin Panel</NavLink>
                       </li>
                     )}
                     <li className={`text-black font-semibold ${user.isAdmin ? '' : 'border-t pt-4'}`}>
                       <NavLink to="/Profile" onClick={() => setIsMenuOpen(false)}>Profile ({user.username})</NavLink>
                     </li>
                     <li className="text-red-500 cursor-pointer font-semibold" onClick={() => { logout(); setIsMenuOpen(false); }}>
                       Log out
                     </li>
                   </>
                 ) : (
                   <>
                     <li className="text-black border-t pt-4">
                       <NavLink to="/Login" onClick={() => setIsMenuOpen(false)}>Log in</NavLink>
                     </li>
                     <li className="text-black">
                       <NavLink to="/Register" onClick={() => setIsMenuOpen(false)}>Sign up</NavLink>
                     </li>
                   </>
                 )}
           </ul>
        </div>
    </header>
  )
}

export default Navbar
