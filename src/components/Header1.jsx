import { useState } from "react";
import { FiPhone } from "react-icons/fi";
import nuceria from '../assets/nuceria.png'
const Header1 = () => {
 

  return (
    <>
      <header className="w-full bg-white shadow-[0_3px_8px_rgba(0,0,0,0.18)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">

        {/* Mobile */}
        <div className="flex flex-col gap-4 lg:hidden">

          <div className="flex justify-center">
            <img
              src={nuceria}
              alt="logo"
              className="h-10 object-contain"
            />
          </div>

          <p className="text-center font-semibold uppercase tracking-[1.5px] text-[11px]">
            Get Your Drip Therapy Now!
          </p>

          <div className="flex flex-col items-center gap-2">
            <div className="border border-black px-4 py-1 text-[11px] font-semibold uppercase tracking-wide">
              IN-HOME DRIP-THERAPY
            </div>

            <div className="flex items-center gap-2 border border-black px-4 py-1">
              <FiPhone size={13} />
              <span className="text-[11px] font-semibold">
                (786) 933-9526
              </span>
            </div>
          </div>

        </div>

        {/* Desktop */}
        <div className="hidden lg:grid grid-cols-3 items-center">

          {/* Left */}
          <div>
            <p className="font-semibold uppercase tracking-[1.5px] text-[11px]">
              Get Your Drip Therapy Now!
            </p>
          </div>

          {/* Center */}
          <div className="flex justify-center">
            <img
              src={nuceria}
              alt="logo"
              className="h-12 object-contain"
            />
          </div>

          {/* Right */}
          <div className="flex flex-col items-end gap-1">

            <div className="border border-black px-4 py-1 text-[10px] font-semibold uppercase tracking-wide">
              IN-HOME DRIP-THERAPY
            </div>

            <div className="flex items-center gap-2 border border-black px-4 py-1">
              <FiPhone size={12} />
              <span className="text-[11px] font-semibold">
                (786) 933-9526
              </span>
            </div>

          </div>

        </div>

      </div>
    </header>
    </>
  );
};

export default Header1;