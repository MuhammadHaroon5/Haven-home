import React from "react";
import ResidencesItem from "./ResidencesItem";
import data from "../Data/ResidencesData";
////////
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/free-mode";
////////
import "../App.css";

function Residences() {
  return (
    <div className="container my-4 revealFromBottom">
      <h3 className="sub-heading marginT">Best Choise</h3>
      <h1 className="hFont">Popular Residences</h1>
      <Swiper
        navigation={{
          prevEl: "#prev-slide",
          nextEl: "#next-slide",
        }}
        spaceBetween={30}
        slidesPerView={1}
        className="d-flex"
        breakpoints={{
          0: {
            slidesPerView: 1,
            spaceBetween: 10,
          },
          480: {
            slidesPerView: 1,
            spaceBetween: 10,
          },
          768: {
            slidesPerView: 1,
            spaceBetween: 15,
          },
          1024: {
            slidesPerView: 2,
            spaceBetween: 15,
          },
          1280: {
            slidesPerView: 3,
            spaceBetween: 10,
          },
        }}
      >
        {data.map((item, index) => (
          <SwiperSlide key={index}>
            <ResidencesItem
              id={item.id}
              img={item.homePic}
              price={item.price}
              name={item.homeName}
              desc={item.homeAddress}
            />
          </SwiperSlide>
        ))}
      </Swiper>
      {/* <div className="zIndex">
        <button className="sBtn" id="next-slide">
          &laquo;
        </button>
        <button className="sBtn" id="prev-slide">
          &raquo;
        </button>
      </div> */}
      <div id="Value"></div>
    </div>
  );
}

export default Residences;
