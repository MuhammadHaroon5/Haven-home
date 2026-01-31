import React from "react";
import { useState } from "react";

function Values() {
  const [currentState, setCurrentState] = useState(0);
  const showText = (id) => {
    if (currentState === id) {
      setCurrentState(0);
    } else {
      setCurrentState(id);
    }
  };

  return (
    <div className="flex flex-col md:flex-row py-44" id="Value">
      <div className="w-full md:w-1/2 md:mr-6">
        <img
          className="w-full max-w-[20rem] md:max-w-[25rem] md:h-[40rem] lg:max-w-[30rem] lg:h-[40rem] rounded-b-2xl h-[30rem] mx-auto relative top-5 rounded-t-[70%] lg:rounded-b-3xl lg:border-[0.8rem] lg:top-10 border-[0.5rem] border-white"
          src="./images/valuePic.jpg"
          alt=""
        />
      </div>
      <div className="flex flex-col justify-between w-full px-5 pt-10 md:w-1/2 sm:px-[20vw] md:px-0 xl:pr-40 lg:pt-20">
        <h4 className="text-xl text-amber-600 md:text-2xl lg:text-3xl xl:text-4xl">Our Value</h4>
        <h2 className="text-2xl font-bold md:text-3xl lg:text-4xl xl:text-5xl">
          Value We Give To You<span className="sub-heading">.</span>
        </h2>
        <p className="font-thin tracking-wide md:text-lg lg:text-xl 2xl:text-2xl lg:pt-1">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Blanditiis
          recusandae veritatis sequi non architecto ipsam quas cumque, tenetur
          accusantium.
        </p>
        {/*  */}
        <div className="flex flex-col justify-between h-full">
          <div className="flex flex-col p-2 mt-5 border border-black rounded-md">
            <span className="flex items-center justify-between">
              <span className="font-bold lg:text-lg xl:text-xl">
                Best interest rates on the market
              </span>
              <button
                className={`w-4 h-4 md:w-8 md:h-8 mr-1 rounded-full duration-200 ${currentState === 1 ? "rotate-[90deg]" : "rotate-[-90deg]"}`}
                onClick={() => showText(1)}
              >
                <img className="w-4 me-2 md:w-8 md:h-8" src="../icons/bullet.png" alt="→" />
              </button>
            </span>
            {currentState === 1 && (
              <div className="font-thin text-justify xl:text-xl">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Impedit
                repellat vero illum, harum porro nemo dolor ducimus itaque modi
                culpa tempora dolorum.
              </div>
            )}
          </div>
          <div className="flex flex-col p-2 mt-5 border border-black rounded-md">
            <span className="flex items-center justify-between">
              
              <span className="font-bold lg:text-lg xl:text-xl">Prevent unstable prices</span>
              <button
                className={`w-4 h-4 md:w-8 md:h-8 mr-1 rounded-full duration-200 ${currentState === 2 ? "rotate-[90deg]" : "rotate-[-90deg]"}`}
                onClick={() => showText(2)}
              >
                <img className="w-4 me-2 md:w-8 md:h-8" src="../icons/bullet.png" alt="→" />
              </button>
            </span>
            {currentState === 2 && (
              <div className="font-thin text-justify xl:text-xl">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Impedit
                repellat vero illum, harum porro nemo dolor ducimus itaque modi
                culpa tempora dolorum.
              </div>
            )}
          </div>
          <div className="flex flex-col p-2 mt-5 border border-black rounded-md">
            <span className="flex items-center justify-between">
          
              <span className="font-bold lg:text-lg xl:text-xl">Best prices on the market</span>
              <button
                className={`w-4 h-4 md:w-8 md:h-8 mr-1 rounded-full duration-200 ${currentState === 3 ? "rotate-[90deg]" : "rotate-[-90deg]"}`}
                onClick={() => showText(3)}
              >
                <img className="w-4 me-2 md:w-8 md:h-8" src="../icons/bullet.png" alt="→" />
              </button>
            </span>
            {currentState === 3 && (
              <div className="font-thin text-justify xl:text-xl">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Impedit
                repellat vero illum, harum porro nemo dolor ducimus itaque modi
                culpa tempora dolorum.
              </div>
            )}
          </div>
          <div className="flex flex-col p-2 mt-5 border border-black rounded-md">
            <span className="flex items-center justify-between">
           
              <span className="font-bold lg:text-lg xl:text-xl">Security of your data</span>
              <button
                className={`w-4 h-4 mr-1 md:w-8 md:h-8 rounded-full duration-200 ${currentState === 4 ? "rotate-[90deg]" : "rotate-[-90deg]"}`}
                onClick={() => showText(4)}
              >
                <img className="w-4 me-2 md:w-8 md:h-8" src="../icons/bullet.png" alt="→" />
              </button>
            </span>
            {currentState === 4 && (
              <div className="font-thin text-justify xl:text-xl">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Impedit
                repellat vero illum, harum porro nemo dolor ducimus itaque modi
                culpa tempora dolorum.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Values;
