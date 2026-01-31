import React from "react";
import ResidencesItem from "./ResidencesItem";
import data from "../Assets/Assets";

function Residences() {
  return (
    <div className="flex flex-col items-start justify-center w-full py-40" id="Residences">
      <h3 className="text-xl font-thin text-amber-600 ps-5 sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl">Best Choise</h3>
      <h1 className="pt-3 pb-10 text-2xl font-bold tracking-wider ps-5 sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl">Popular Residences</h1>
      <div className="flex items-start justify-center py-3 overflow-x-hidden w-fit swiper">
        {data.map((item) => (
          <ResidencesItem
            id={item.id}
            img={item.homePic}
            price={item.price}
            name={item.homeName}
            desc={item.homeAddress}
          />
        ))}
        {data.map((item) => (
          <ResidencesItem
            id={item.id}
            img={item.homePic}
            price={item.price}
            name={item.homeName}
            desc={item.homeAddress}
          />
        ))}
      </div>
    </div>
  );
}

export default Residences;
