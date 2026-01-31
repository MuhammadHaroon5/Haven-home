import React, { useState } from "react";

const Navbar = () => {
  const [showNav, setShowNav] = useState(false);
  return (
    <div className="fixed z-[999] top-0 w-full flex items-center justify-between md:justify-evenly border-b-4 border-black shadow-md shadow-black h-[5rem] bg-slate-900 text-white">
      <div className="flex items-center justify-center md:w-1/3">
        <img className="w-8 sm:w-10 md:w-14" src="./icons/Logo.png" alt="" />
        <a
          href="/"
          className="ml-1 text-sm font-thin sm:text-xl md:text-2xl"
        >
          Haven Home
          <span className="font-bold underline text-amber-500">s</span>
        </a>
      </div>
      <div
        className={`${showNav ? "translate-y-14 md:translate-y-0" : "-translate-y-[100vw] md:translate-y-0"} ps-2 md:ps-10 justify-start bg-slate-900 pt-10 md:pt-0 md:bg-none w-full duration-200 transition-transform absolute md:relative md:flex-row top-0 flex flex-col md:space-x-3 lg:space-x-8 md:w-2/3`}
      >
        <a
          href="#Home"
          className="pt-5 mt-1 tracking-wider duration-200 border-b-2 border-amber-600/20 hover:font-bold hover:bg-slate-500/30 md:hover:bg-transparent md:hover:border-amber-600 md:text-lg lg:text-xl xl:text-2xl md:pt-0"
          onClick={(e) => {
            setShowNav(false);
          }}
        >
          Home
        </a>
        <a
          href="#Residences"
          className="pt-5 mt-1 tracking-wider duration-200 border-b-2 border-amber-600/20 hover:font-bold hover:bg-slate-500/30 md:hover:bg-transparent md:hover:border-amber-600 md:text-lg lg:text-xl xl:text-2xl md:pt-0"
          onClick={(e) => {
            setShowNav(false);
          }}
        >
          Residences
        </a>
        <a
          href="#Value"
          className="pt-5 mt-1 tracking-wider duration-200 border-b-2 border-amber-600/20 hover:font-bold hover:bg-slate-500/30 md:hover:bg-transparent md:hover:border-amber-600 md:text-lg lg:text-xl xl:text-2xl md:pt-0"
          onClick={(e) => {
            setShowNav(false);
          }}
        >
          Value
        </a>
        <a
          href="#Contact"
          className="pt-5 mt-1 tracking-wider duration-200 border-b-2 border-amber-600/20 hover:font-bold hover:bg-slate-500/30 md:hover:bg-transparent md:hover:border-amber-600 md:text-lg lg:text-xl xl:text-2xl md:pt-0"
          onClick={(e) => {
            setShowNav(false);
          }}
        >
          Contact
        </a>
      </div>
      <div className="flex items-center justify-end px-3 space-x-2 md:w-1/3">
        <button className="px-3 py-1 mx-2 text-xs duration-200 bg-transparent border rounded md:text-xl hover:bg-amber-500 hover:text-black hover:rounded-lg text-amber-500 border-amber-500">
          Get Started
        </button>
        <div
          onClick={() => setShowNav((prev) => !prev)}
          className="h-8 p-1 m-1 border rounded cursor-pointer md:hidden border-amber-600/40 hover:border-white bg-amber-500/30"
        >
          <div className="w-5 h-1 bg-white rounded"></div>
          <div className="w-5 h-1 mt-1 bg-white rounded"></div>
          <div className="w-5 h-1 mt-1 bg-white rounded"></div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
