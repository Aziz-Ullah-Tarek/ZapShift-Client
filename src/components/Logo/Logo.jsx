import React from 'react';
import logoImage from '../../assets/logo.png';
const Logo = () => {
    return (
        <div className='flex items-end
        '>
            <img src={logoImage} alt="Logo" />
            <h3 className='text-3xl font-bold -ms-2.5'>ZapShift</h3>
        </div>
    );
};

export default Logo;