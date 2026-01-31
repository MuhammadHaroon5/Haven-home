import React from "react";

function Contact() {
  return (
    <div className="flex flex-col md:flex-row py-44" id="Contact">
      <div className="flex flex-col justify-between w-full pt-10 ps-5 md:w-1/2 md:ps-3 lg:ps-32 lg:pt-20">
        <h4 className="text-xl text-amber-600 md:text-2xl lg:text-3xl xl:text-4xl md:px-5">
          Easy to Contact Us
        </h4>
        <h2 className="text-2xl font-bold md:text-3xl lg:text-4xl xl:text-5xl md:ps-5">
          Contact Us<span className="sub-heading">.</span>
        </h2>
        <p className="px-5 font-thin">
          Is there a problem finding your dream home? Need a guide in buying
          first home? or need a consultation on residential issues?{" "}
          <span className="block font-bold">Just contact us.</span>
        </p>
        {/*  */}
        <div className="flex flex-col items-center justify-between w-full px-5 pt-10">
          <div className="flex justify-between w-full">
            <div className="flex flex-col justify-between w-1/2 mx-1 mt-3 border rounded cursor-pointer border-amber-500">
              <span className="mx-auto my-2">
                <img className="w-8" src="../icons/black (1).png" alt="" />
              </span>
              <span className="mx-auto font-bold tracking-wide">Email</span>
              <h6 className="mx-auto font-thin">haroobrf@gmail.com</h6>
              <button className="w-full py-1 text-xl tracking-wide rounded-t-lg bg-amber-500">
                Email Now
              </button>
            </div>
            <div className="flex flex-col justify-between w-1/2 mx-1 mt-3 border rounded cursor-pointer border-amber-500">
              <span className="mx-auto my-2">
                <img className="w-8" src="../icons/black (2).png" alt="" />
              </span>
              <span className="mx-auto font-bold tracking-wide">Call</span>
              <h6 className="mx-auto font-thin">+92 316 9761638</h6>
              <button className="w-full py-1 text-xl tracking-wide rounded-t-lg bg-amber-500">
                Call Now
              </button>
            </div>
          </div>
          <div className="flex justify-between w-full">
            <div className="flex flex-col justify-between w-1/2 mx-1 mt-3 border rounded cursor-pointer border-amber-500">
              <span className="mx-auto my-2">
                <img
                  className="w-8"
                  src="../icons/transparent (1).png"
                  alt=""
                />
              </span>
              <span className="mx-auto font-bold tracking-wide">WhatsApp</span>
              <h6 className="mx-auto font-thin">+92 316 9761638</h6>
              <button className="w-full py-1 text-xl tracking-wide rounded-t-lg bg-amber-500">
                Chat Now
              </button>
            </div>
            <div className="flex flex-col justify-between w-1/2 mx-1 mt-3 border rounded cursor-pointer border-amber-500">
              <span className="mx-auto my-2">
                <img
                  className="w-8"
                  src="../icons/transparent (2).png"
                  alt=""
                />
              </span>
              <span className="mx-auto font-bold tracking-wide">Website</span>
              <h6 className="mx-auto font-thin">haroon-webdev.vercel.app</h6>
              <button className="w-full py-1 text-xl tracking-wide rounded-t-lg bg-amber-500">
                Go Now
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="w-full md:w-1/2 md:mr-6">
        <img
          className="w-full max-w-[20rem] md:max-w-[25rem] md:h-[40rem] lg:max-w-[30rem] lg:h-[40rem] rounded-b-2xl h-[30rem] mx-auto relative top-5 rounded-t-[70%] lg:rounded-b-3xl lg:border-[0.8rem] lg:top-10 border-[0.5rem] border-gray-300"
          src="./images/contactPic.jpg"
          alt=""
        />
      </div>
    </div>
  );
}

export default Contact;
