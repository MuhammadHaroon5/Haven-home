import React from "react";
import "../App.css";

function Footer() {
  return (
      <div className="container marginT mb-4 b-1">
        <div className="d-block d-sm-block d-lg-flex fdetails">
          <div className="footerItem">
            <h3 className="footerFont textCenter">Haven Homes</h3>
            <p className="footerFont footerTxt textCenter">
              Lorem ipsum dolor, sit amet consectetur adipisicing elit.
            </p>
          </div>
          <div className="d-block d-sm-flex justify-content-center">
            <div className="footerItem">
              <h4 className="footerH fheading">About</h4>
              <h6 className="footerFont mt-3 link">About Us</h6>
              <h6 className="footerFont mt-3 link">Features</h6>
              <h6 className="footerFont mt-3 link">News & Blog</h6>
            </div>
            <div className="footerItem">
              <h4 className="footerH fheading">Company</h4>
              <h6 className="footerFont mt-3 link">How We Work?</h6>
              <h6 className="footerFont mt-3 link">Capital</h6>
              <h6 className="footerFont mt-3 link">Security</h6>
            </div>
          </div>
          <div className="d-block d-sm-flex justify-content-center">
            <div className="footerItem">
              <h4 className="footerH fheading">Support</h4>
              <h6 className="footerFont mt-3 link">FAQs</h6>
              <h6 className="footerFont mt-3 link">Support center</h6>
              <h6 className="footerFont mt-3 link">Contact Us</h6>
            </div>
            <div className="footerItem">
              <h4 className="footerH fheading">Follow us</h4>
              <div className="d-flex">
                <h6 className="footerFont link me-1">
                  <img
                    className="contact-logo mx-2 hover"
                    src="./icons/followUs (1).png"
                    alt=""
                  />
                </h6>
                <h6 className="footerFont link mx-2">
                  <img
                    className="contact-logo mx-2 hover"
                    src="./icons/followUs (2).png"
                    alt=""
                  />
                </h6>
                <h6 className="footerFont link ms-1">
                  <img
                    className="contact-logo large mx-2 hover"
                    src="./icons/followUs (3).png"
                    alt=""
                  />
                </h6>
              </div>
            </div>
          </div>
        </div>
        <div className="restart">
        <button className="restartBtn"><a href="#Home" onClick={e=>e.preventDefault} className="restart-symbol">&laquo;</a></button>
        </div>
        <div className="d-flex justify-content-between mt-4">
          <div className="footerItem text-black text">
            Created by <span className="myName text">M.Haroon</span> | All
            Rights Reserved
          </div>
          <div className="footerItem">
            <span className="d-inline-block me-3 text-black link text">
              Terms & Agreements
            </span>
            <span className="d-inline-block me-3 text-black link text">
              Privacy Policy
            </span>
          </div>
        </div>
      </div>
  );
}

export default Footer;
