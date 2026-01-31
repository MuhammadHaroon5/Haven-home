import React from "react";

function Hhome() {
  return (
    <div className="pt-[10rem] text-white bg-slate-900 w-full flex justify-center items-center" id="Home">
      <div className="flex flex-col items-center justify-center md:flex-row home">
        <div className="flex flex-col ps-2 lg:space-y-6">
          <h1 className="text-2xl font-bold tracking-wider lg:text-5xl xl:text-6xl 2xl:text-7xl sm:text-4xl">
            <span className="block">Discover</span>
            <span className="block">Most Suitable</span>{" "}
            <span className="block">Homes</span>
          </h1>
          <p className="my-3 font-sans text-justify sm:w-[60%]">
            Find a variety of homes that suit you very easily, forget all difficulties in finding a residence for you
          </p>
          <div className="w-[90%] flex justify-between items-center px-1 bg-white rounded max-w-[20rem]">
          <input
            className="w-full h-full py-2 font-sans text-black outline-none ps-2"
            type="search"
            placeholder="Search by Location..."
          />
          <button className="myBtn">
            <img className="w-8 pl-1 mx-2 border-l border-black" src="../icons/search.png" alt="" /></button>
          </div>
          <div className="flex items-center w-full py-5 space-x-9">
            <div className="flex flex-col justify-start">
              <h3 className="text-xl font-bold">
                9K <span className="text-amber-600">+</span>
              </h3>
              <p className="font-thin text-white/70">
                Premium <span className="block">Product</span>
              </p>
            </div>
            <div className="flex flex-col justify-start">
              <h3 className="text-xl font-bold">
                2K <span className="text-amber-600">+</span>
              </h3>
              <p className="font-thin text-white/70">
                Happy <span className="block">Customers</span>
              </p>
            </div>
            <div className="flex flex-col justify-start">
              <h3 className="text-xl font-bold">
                28K <span className="text-amber-600">+</span>
              </h3>
              <p className="font-thin text-white/70">
                Awardss <span className="block">Wininng</span>
              </p>
            </div>
          </div>
        </div>
        <div className="w-full md:w-1/2 md:mr-6">
          <img className="w-full max-w-[20rem] lg:max-w-[30rem] lg:h-[40rem] rounded-b-2xl h-[30rem] mx-auto relative top-5 rounded-t-[70%] lg:rounded-b-3xl lg:border-[0.8rem] lg:top-10 border-[0.5rem] border-white" src="./images/homePic.jpg" alt="" />
        </div>
      </div>
    </div>
  );
}

export default Hhome;
