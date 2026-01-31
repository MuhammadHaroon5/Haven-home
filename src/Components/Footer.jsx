import React from "react";

function Footer() {
  return (
    <div className="relative w-full pt-10">
      <div className="flex flex-col items-start space-y-12 md:flex-row md:justify-evenly md:space-y-0">
        <div className="flex flex-col">
          <h3 className="text-2xl font-bold tracking-wide lg:text-3xl">Haven Homes</h3>
          <p className="pt-5 text-xl font-thin">
            Lorem ipsum dolor, sit amet consectetur{" "}
            <span className="block">adipisicing elit.</span>
          </p>
        </div>
        <div className="flex flex-col">
          <h4 className="text-2xl font-bold text-gray-500">About</h4>
          <h6 className="mt-3 text-xl tracking-wide cursor-pointer hover:underline">About Us</h6>
          <h6 className="mt-3 text-xl tracking-wide cursor-pointer hover:underline">Features</h6>
          <h6 className="mt-3 text-xl tracking-wide cursor-pointer hover:underline">News & Blog</h6>
        </div>
        <div className="flex flex-col">
          <h4 className="text-2xl font-bold text-gray-500">Company</h4>
          <h6 className="mt-3 text-xl tracking-wide cursor-pointer hover:underline">How We Work?</h6>
          <h6 className="mt-3 text-xl tracking-wide cursor-pointer hover:underline">Capital</h6>
          <h6 className="mt-3 text-xl tracking-wide cursor-pointer hover:underline">Security</h6>
        </div>
        <div className="flex flex-col">
          <h4 className="text-2xl font-bold text-gray-500">Support</h4>
          <h6 className="mt-3 text-xl tracking-wide cursor-pointer hover:underline">FAQs</h6>
          <h6 className="mt-3 text-xl tracking-wide cursor-pointer hover:underline">Support center</h6>
          <h6 className="mt-3 text-xl tracking-wide cursor-pointer hover:underline">Contact Us</h6>
        </div>
        <div className="flex flex-col">
          <h4 className="text-2xl font-bold text-gray-500">Follow us</h4>
          <div className="flex pt-5 space-x-3">
              <img className="w-8 h-8" src="./icons/followUs (1).png" alt="" />
              <img className="w-8 h-8" src="./icons/followUs (2).png" alt="" />
              <img className="relative w-12 h-12 bottom-3 right-2" src="./icons/followUs (3).png" alt="" />
          </div>
        </div>
      </div>
        <button className="absolute px-3 py-1 pb-2 text-3xl rotate-90 rounded-md bg-amber-400 hover:bg-amber-300 bottom-10 right-5">
          <a
            href="#Home"
            onClick={(e) => e.preventDefault}
          >
            <span className="">
            &laquo;

            </span>
          </a>
        </button>
      <div className="flex flex-col mt-10 mb-4 justify-evenly md:flex-row">
        <h3 className="text-xl font-thin tracking-wide">
          Designed By ❤ with ☕
        </h3>
        <h3 className="text-xl font-thin tracking-wide">
          Developer <a href="https://haroon-webdev.vercel.app" target="_blank" rel="noreferrer" className="underline text-amber-600 underline-offset-2">M.Haroon</a>
        </h3>
      </div>
    </div>
  );
}

export default Footer;
