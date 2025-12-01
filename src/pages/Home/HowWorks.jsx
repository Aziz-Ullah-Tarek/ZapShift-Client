import React from 'react';
import { FaCarSide } from "react-icons/fa";

const HowWorks = () => {
    return (
        <div>
    <h3 className="font-bold text-3xl mt-[50px] text-center">How It Works</h3>

    <div className="max-w-7xl mx-auto px-4 mt-5 mb-12">
        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 place-items-center">

            {/* Card */}
            <div className="h-[220px] w-full max-w-[280px] bg-gray-300 rounded-2xl">
                <div className="p-5 text-6xl"><FaCarSide /></div>
                <div>
                    <h4 className="font-semibold text-xl p-1">Booking Pick & Drop</h4>
                    <p className="p-1">From personal packages to business shipments — we deliver on time, every time.</p>
                </div>
            </div>

            <div className="h-[220px] w-full max-w-[280px] bg-gray-300 rounded-2xl">
                <div className="p-5 text-6xl"><FaCarSide /></div>
                <div>
                    <h4 className="font-semibold text-xl p-1">Booking Pick & Drop</h4>
                    <p className="p-1">From personal packages to business shipments — we deliver on time, every time.</p>
                </div>
            </div>

            <div className="h-[220px] w-full max-w-[280px] bg-gray-300 rounded-2xl">
                <div className="p-5 text-6xl"><FaCarSide /></div>
                <div>
                    <h4 className="font-semibold text-xl p-1">Booking Pick & Drop</h4>
                    <p className="p-1">From personal packages to business shipments — we deliver on time, every time.</p>
                </div>
            </div>

            <div className="h-[220px] w-full max-w-[280px] bg-gray-300 rounded-2xl">
                <div className="p-5 text-6xl"><FaCarSide /></div>
                <div>
                    <h4 className="font-semibold text-xl p-1">Booking Pick & Drop</h4>
                    <p className="p-1">From personal packages to business shipments — we deliver on time, every time.</p>
                </div>
            </div>

        </div>
    </div>
</div>

    );
};

export default HowWorks;