
import { NavLink, useLocation } from "react-router-dom";
import { GiHamburgerMenu } from "react-icons/gi";
import { useState } from "react";
import OffCanvaseMenu from "./offCanvasMenu";
import { useEffect } from "react";
export default function Navbar() {
  const location = useLocation().pathname;
  console.log(location)
  const isHome = location === "/";
  const [showoff, setShowoff] = useState(false);



  const menu = [
    { name: "Home", to: "/" },
    { name: "Projects", to: "/project" },
    { name: "About", to: "/about" },
    { name: "Contact", to: "/contact" },
  ];

  // وقتی مسیر تغییر کرد، منوی OffCanvas بسته شود
  // eslint-disable-next-line react-hooks/exhaustive-deps
useEffect(() => {
  setShowoff(false);
}, [location]);



  const showoffHandler = () => {
    setShowoff((prev) => !prev);
  };


  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-colors duration-300 ${
        isHome ? "bg-black/0" : "bg-white shadow-md"
      }`}
    >
      <div className="container mx-auto flex flex-row-reverse justify-between items-center p-4 px-[50px]">
        {/* Logo */}
        <h1
          className={`text-2xl font-bold transition-colors duration-300 ${
            isHome ? "text-white" : "text-black"
          }`}
        >
          Interior Studio
        </h1>

        {/* دسکتاپ منو */}
        <ul className="hidden lg:flex space-x-6 font-medium">
          {menu.map((item) => (
            <li key={item.to} className="relative group">
              <NavLink to={item.to}>
                <span
                  className={`relative px-2 py-1 cursor-pointer transition-colors duration-300 ${
                    isHome ? "text-white" : "text-black"
                  }`}
                >
                  {item.name}
                  {isHome && (
                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-white opacity-0 group-hover:opacity-100 transition-all duration-300"></span>
                  )}
                </span>
              </NavLink>
            </li>
          ))}
        </ul>

        {/* همبرگر موبایل */}
        <GiHamburgerMenu
          className={`lg:hidden mt-1 text-2xl cursor-pointer ${
            isHome ? "text-white" : "text-black"
          }`}
          onClick={showoffHandler}
        />

        {/* منوی OffCanvas موبایل */}
        {showoff && <OffCanvaseMenu setShowoff={setShowoff} menu={menu} />}
      </div>
    </nav>
  );
}
