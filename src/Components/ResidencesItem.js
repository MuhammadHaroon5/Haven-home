import React from 'react';
import "../App.css";

function ResidencesItem(props) {
  return (
    <div className='ritem my-2 allResItemContainer' key={props.id}>
      <img className='rimage' src={props.img} alt="" />
      <div className='detailSec'>
        <h5 className='price'><span className='sub-heading'>$</span> {props.price}</h5>
        <h3 className='BFont'>{props.name}</h3>
        <p className='tFont text-start'>{props.desc}</p>
      </div>
    </div>
  );
}

export default ResidencesItem;
