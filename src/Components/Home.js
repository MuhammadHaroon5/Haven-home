import React from "react";
import "../App.css";

function Hhome() {
  return (
    <div className="container-fluid pt-4" id="Home">
      <div className="d-flex home pt-4">
        <div className="item first">
          <h1 className="my-4 hFont" id="main-heading">
            <span className="d-block">Discover</span>
            <span className="d-block">Most Suitable</span>{" "}
            <span className="d-block">Homes</span>
          </h1>
          <p className="my-4 disabled tFont cB">
            Find a variety of homes that suit you very easily, forget all difficulties in finding a residence for you
          </p>
          <div className="d-flex justify-content-center align-items-center bg-white input-div">
          <input
            className="form-control me-2 search"
            type="search"
            placeholder="Search by Location..."
          />
          <button className="myBtn"><img className="search-logo" src="../icons/search.png" alt="" /></button>
          </div>
          <div className="lower d-flex my-4">
            <div className="lItem mx-3">
              <h3>
                9K <span className="plus">+</span>
              </h3>
              <p className="tFont disabled cB">
                Premium <span className="d-block disabled">Product</span>
              </p>
            </div>
            <div className="lItem mx-3">
              <h3>
                2K <span className="plus">+</span>
              </h3>
              <p className="tFont disabled cB">
                Happy <span className="d-block disabled">Customer</span>
              </p>
            </div>
            <div className="lItem mx-3">
              <h3>
                28K <span className="plus">+</span>
              </h3>
              <p className="tFont disabled cB">
                Awards <span className="d-block disabled">Winning</span>
              </p>
            </div>
          </div>
        </div>
        <div className="item second">
          <img className="homeImage" src="./images/homePic.jpg" alt="" />
        </div>
      </div>
    </div>
  );
}

export default Hhome;
