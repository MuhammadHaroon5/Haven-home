import React from "react";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-dark navBar">
      <div className="container w-80">
        <span className="navbar-brand text-white">
          <img className="logo link" src="./icons/Logo.png" alt="" />Haven Home<span className="navlogo">s</span>
        </span>
        <button
          className="navbar-toggler bg-white"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbar"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbar">
          <ul className="navbar-nav m-auto mb-2 mb-lg-0">
            <li className="nav-item mx-3">
              <a className="nav-link text-white active" onClick={e=>e.preventDefault} href="#Home">
                <span className="navHover">Home</span> 
              </a>
            </li>
            <li className="nav-item mx-3">
              <a className="nav-link text-white" onClick={e=>e.preventDefault} href="#Residences">
                <span className="navHover">Residences</span> 
              </a>
            </li>
            <li className="nav-item mx-3">
              <a className="nav-link text-white" onClick={e=>e.preventDefault} href="#Value">
                <span className="navHover">Value</span> 
              </a>
            </li>
            <li className="nav-item mx-3">
              <a className="nav-link text-white" onClick={e=>e.preventDefault} href="#Contact">
                <span className="navHover">Contact</span> 
              </a>
            </li>
          </ul>
          <form className="d-flex">
            <button className="btn btn-outline-warning" type="submit">
              Get Started
            </button>
          </form>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
