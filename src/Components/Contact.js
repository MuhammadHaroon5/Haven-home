import React from "react";
import "../App.css";

function Contact() {
  return (
    <>
      <div id="Contact"></div>
      <div className="container d-flex justify-content-between vContainer revealFromBottom">
        <div className="vItem">
          <h4 className="sub-heading">Contact Us</h4>
          <h2 className="hFont">
            Easy to Contact us<span className="sub-heading">.</span>
          </h2>
          <p className="tFont me-4">
            Is there a problem finding your dream home? Need a guide in buying
            first home? or need a consultation on residential issues?{" "}
            <span className="text-dark d-block">Just contact us.</span>
          </p>
          <div className="d-flex flex-column justify-content-center mt-4">
            <div className="row justify-content-between m-3 contact-item">
              <div className="col-sm-12 col-6 contact-child">
                <span className="image-div my-2">
                  <img
                    className="contact-logo"
                    src="../icons/black (1).png"
                    alt=""
                  />
                </span>
                <span className="Bfont disBlock">Email</span>
                <h6 className="BFont toright small">
                  haroobrf
                  <span className="disBlock text-black">@gmail.com</span>
                </h6>
                <button className="btn btn-warning my-2">Email Now</button>
              </div>
              <div className="col-sm-12 col-lg-6 contact-child">
                <span className="image-div my-2">
                  <img
                    className="contact-logo"
                    src="../icons/black (2).png"
                    alt=""
                  />
                </span>
                <span className="Bfont disBlock">Call</span>
                <h6 className="BFont toright">+92 316 9761638</h6>
                <button className="btn btn-warning my-2">Call Now</button>
              </div>
            </div>
            {/*  */}
            <div className="row justify-content-between m-3 contact-item">
              <div className="col-12 col-lg-6 contact-child">
                <span className="image-div my-2">
                  <img
                    className="contact-logo lg"
                    src="../icons/transparent (1).png"
                    alt=""
                  />
                </span>
                <span className="Bfont disBlock">WhatsApp</span>
                <h6 className="BFont toright">+92 316 9761638</h6>
                <button className="btn btn-warning my-2">Chat Now</button>
              </div>
              <div className="col-12 col-lg-6 contact-child lower">
                <span className="image-div my-2">
                  <img
                    className="contact-logo sm"
                    src="../icons/transparent (2).png"
                    alt=""
                  />
                </span>
                <span className="Bfont disBlock">Message</span>
                <h6 className="BFont toright">+92 316 9761638</h6>
                <button className="btn btn-warning my-2">Message Now</button>
              </div>
            </div>
          </div>
        </div>
        <div className="vI">
          <img
            className="vImg"
            id="contact-img"
            src="./images/ResidencesPic (2).jpg"
            alt=""
          />
        </div>
      </div>
    </>
  );
}

export default Contact;
