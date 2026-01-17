import React from "react";
import { useState } from "react";
import "../App.css";

function Values() {
  const [showTxt, setshowTxt] = useState("↓");
  const showText = id => {
    const text = document.getElementById(id)
    text.classList.toggle("show")
  }

  return (
    <div className="container d-flex justify-content-between marginY vContainer revealFromBottom">
      <div className="vI">
        <img className="vImg" src="./images/ValuePic.jpg" alt="" />
      </div>
      <div className="vItem">
        <h4 className="sub-heading">Our Value</h4>
        <h2 className="hFont">
          Value We Give To You<span className="sub-heading">.</span>
        </h2>
        <p className="tFont">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Blanditiis
          recusandae veritatis sequi non architecto ipsam quas cumque, tenetur
          accusantium.
        </p>
        {/*  */}
        <div className="collapseItem my-4 cursor">
            <span className="d-inline-block hFont text-center"><img className="bullet me-1" src="../icons/bullet.png" alt="→" /><span className="bullet-text BFont">Best interest rates on the market</span></span>
          <button
            className="cBtn hFont"
            onClick={()=>showText("text1")}
          >{showTxt}</button>
          <div className="tFont collapse-text" id="text1">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Impedit
            repellat vero illum, harum porro nemo dolor ducimus itaque modi
            culpa tempora dolorum.
          </div>
        </div>
        {/*  */}
        <div className="collapseItem my-4 cursor">
            <span className="d-inline-block hFont text-center"><img className="bullet me-1" src="../icons/bullet.png" alt="→" /><span className="bullet-text BFont">Prevent unstable prices</span></span>
          <button
            className="cBtn hFont"
            onClick={()=>showText("text2")}
          >{showTxt}</button>
          <div className="tFont collapse-text" id="text2">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Impedit
            repellat vero illum, harum porro nemo dolor ducimus itaque modi
            culpa tempora dolorum.
          </div>
        </div>
        {/*  */}
        <div className="collapseItem my-4 cursor">
            <span className="d-inline-block hFont text-center"><img className="bullet me-1" src="../icons/bullet.png" alt="→" /><span className="bullet-text BFont">Best prices on the market</span></span>
            <button
            className="cBtn hFont"
            onClick={()=>showText("text3")}
          >{showTxt}</button>
          <div className="tFont collapse-text" id="text3">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Impedit
            repellat vero illum, harum porro nemo dolor ducimus itaque modi
            culpa tempora dolorum.
          </div>
        </div>
        {/*  */}
        <div className="collapseItem my-4 cursor">
            <span className="d-inline-block hFont text-center"><img className="bullet me-1" src="../icons/bullet.png" alt="→" /><span className="bullet-text BFont">Security of your data</span></span>
            <button
            className="cBtn hFont"
            onClick={()=>showText("text4")}
          >{showTxt}</button>
          <div className="tFont collapse-text" id="text4">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Impedit
            repellat vero illum, harum porro nemo dolor ducimus itaque modi
            culpa tempora dolorum.
          </div>
        </div>
      </div>
    </div>
  );
}

export default Values;
