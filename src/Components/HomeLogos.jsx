import React from 'react';

function Logos() {
  return (
    <div className='flex items-center py-32 justify-evenly'>
        <div className="flex flex-col items-center justify-start cursor-pointer w-1/6 space-y-1 max-w-[30rem] scale-90 hover:scale-100 duration-150">
            <img className="w-full duration-150 hover:opacity-100 opacity-60" src="./icons/logos (1).png" alt="" />
            <h3 className='text-xs font-bold text-center xl:text-2xl sm:text-lg md:text-xl text-black/70'><span className='logo1pro'>PRO</span>LOGIS</h3>
        </div>
        <div className="flex flex-col items-center justify-start cursor-pointer w-1/6 space-y-1 max-w-[30rem] scale-90 hover:scale-100 duration-150">
            <img className="w-full duration-150 hover:opacity-100 opacity-60" src="./icons/logos (2).png" alt="" />
            <h3 className='text-xs font-bold text-center xl:text-2xl sm:text-lg md:text-xl text-black/70'>AMERICAN TOWER</h3>
        </div>
        <div className="flex flex-col items-center justify-start cursor-pointer w-1/6 space-y-1 max-w-[30rem] scale-90 hover:scale-100 duration-150">
            <img className="w-full duration-150 hover:opacity-100 opacity-60" src="./icons/logos (3).png" alt="" />
            <h3 className='text-xs font-bold text-center xl:text-2xl sm:text-lg md:text-xl text-black/70'>EQUINIX</h3>
        </div>
        <div className="flex flex-col items-center justify-start cursor-pointer w-1/6 space-y-1 max-w-[30rem] scale-90 hover:scale-100 duration-150">
            <img className="w-full duration-150 hover:opacity-100 opacity-60" src="./icons/logos (4).png" alt="" />
            <h3 className='text-xs font-bold text-center xl:text-2xl sm:text-lg md:text-xl text-black/70'>DIGITAL REALITY</h3>
        </div>
    </div>
  );
}

export default Logos;
