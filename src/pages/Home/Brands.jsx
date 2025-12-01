import React from 'react';
import Marquee from "react-fast-marquee";
import amazon from '../../assets/brands/amazon.png'
import casio from '../../assets/brands/casio.png';
import moonstar from '../../assets/brands/moonstar.png';
import star from '../../assets/brands/star.png';
import start_people from '../../assets/brands/start_people.png';
import amazon_vector from '../../assets/brands/amazon_vector.png';

const AllBrands = [amazon, casio, moonstar, star, start_people, amazon_vector];
const Brands = () => {
    return (
         <Marquee
      speed={30} 
      pauseOnHover={true} 
      gradient={false} 
      className="py-10"
    >
      {
       AllBrands.map((brand,index )=> <img key={index} src={brand} className="h-6 mx-8" alt={`brand${index}`} />)
      }
    </Marquee>
    );
};

export default Brands;