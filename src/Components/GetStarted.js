import React from "react";
import "../App.css";

function GetStarted() {
  return (
    <div className="myContainer d-flex flex-column justify-content-center align-items-center bg-primary p-4 marginY revealFromBottom">
      <h1 className="my-4 BFont text-white myText">
        Get Started with Haven Homes
      </h1>
      <p className="tFont text-white my-4 mypara">
        Get started and find super attractive price quotes from us, Find your
        residence soon
      </p>
      <button className="btn btn-warning myBtn my-4">Get Started</button>
    </div>
  );
}

export default GetStarted;
