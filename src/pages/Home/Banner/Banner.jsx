import React from 'react';
import "react-responsive-carousel/lib/styles/carousel.min.css"; 
import { Carousel } from 'react-responsive-carousel';
import bannerImg1 from '../../../assets/banner/banner1.png';
import bannerImg2 from '../../../assets/banner/banner2.png';
import bannerImg3 from '../../../assets/banner/banner3.png';
import { MdArrowCircleRight } from "react-icons/md";

const Banner = () => {
    return (
             <Carousel autoPlay={true} infiniteLoop={true} showThumbs={false}>
    <div className="relative">
        <img src={bannerImg1} />

        <button 
            className=" flex items-center bg-primary px-4 py-2 text-white font-semibold absolute top-[85%] rounded-full left-10 transform -translate-y-1/2"
        >
            Track Your Parcel
             <MdArrowCircleRight />
        </button>
        
    </div>

    <div className="relative">
        <img src={bannerImg2} />

        <button 
            className=" flex items-center bg-primary px-4 py-2 text-white font-semibold absolute top-[85%] rounded-full left-10 transform -translate-y-1/2"
        >
            Track Your Parcel
            <MdArrowCircleRight />
        </button>
    </div>


    <div className="relative">
        <img src={bannerImg3} />

        <button 
            className=" flex items-center bg-primary px-4 py-2 text-white font-semibold absolute top-[85%] rounded-full left-10 transform -translate-y-1/2"
        >
            Track Your Parcel
            <MdArrowCircleRight />
        </button>
    </div>
</Carousel>

    );
};

export default Banner;