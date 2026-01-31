import React from 'react';

function ResidencesItem(props) {
  return (
    <div className="shadow-md hover:shadow-black cursor-pointer hover:scale-[1.03] duration-200 md:max-w-[30rem] w-[100vw] max-w-[20rem] mr-5" key={props.id}>
      <img className='w-full h-[15rem] md:h-[20rem] rounded-md' src={props.img} alt="" />
      <div className="flex flex-col p-2">
        <h5 className='text-2xl tracking-wider md:text-4xl'><span className='text-amber-500'>$</span> {props.price}</h5>
        <h3 className='text-2xl font-semibold tracking-wider md:text-3xl'>{props.name}</h3>
        <p className='text-xl font-thin md:text-2xl'>{props.desc}</p>
      </div>
    </div>
  );
}

export default ResidencesItem;
