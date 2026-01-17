import React from 'react';

function Logos() {
  return (
    <div className='container logosC revealFromBottom' id='Residences'>
        <div className="logoItem">
            <img className='logosL' src="./icons/logos (1).png" alt="" />
            <h3 className='text logo1'><span className='logo1pro'>PRO</span>LOGIS</h3>
        </div>
        <div className="logoItem">
            <img className='logosL' src="./icons/logos (2).png" alt="" />
            <h3 className='text logo2'>AMERICAN TOWER</h3>
        </div>
        <div className="logoItem">
            <img className='logosL' src="./icons/logos (3).png" alt="" />
            <h3 className='text logo3'>EQUINIX</h3>
        </div>
        <div className="logoItem">
            <img className='logosL' src="./icons/logos (4).png" alt="" />
            <h3 className='text logo4'>DIGITAL REALITY</h3>
        </div>
    </div>
  );
}

export default Logos;
