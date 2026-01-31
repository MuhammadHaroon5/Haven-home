import React from "react";

function GetStarted() {
  return (
    <div className="my-40 w-[80%] bg-blue-500 rounded-md border-[1rem] border-blue-300 flex flex-col justify-evenly items-center py-5">
      <h1 className="font-serif text-xl font-bold text-center text-white sm:text-2xl sm:tracking-wide md:text-4xl lg:py-4">Get Started with Haven Homes</h1>
      <p className="px-10 py-2 text-center text-white/80 sm:text-xl sm:py-7 sm:px-20 md:px-32 md:text-2xl lg:py-11 lg:px-[20%]">
        Get started and find super attractive price quotes from us, Find your
        residence soon
      </p>{" "}
      <button className="px-3 py-1 mx-2 text-xs duration-200 bg-transparent border rounded md:text-xl hover:bg-amber-500 hover:text-black hover:rounded-lg text-amber-500 border-amber-500 lg:text-2xl lg:mb-5">
        Get Started
      </button>
    </div>
  );
}

export default GetStarted;
