import React from 'react'

import nuceria from '../assets/nuceria.png'
import { NavLink } from 'react-router-dom';
import { FiPhone, FiMenu, FiX } from "react-icons/fi";
import { useState } from "react";


const Header2 = () => {
    const [open, setOpen] = useState(false);
    return (
        <>
        <header className="w-full bg-white shadow-[0_3px_8px_rgba(0,0,0,0.18)]">
  <div className="max-w-7xl mx-auto px-4 lg:px-6 py-3">

    {/* Mobile */}
    <div className="flex items-center justify-between lg:hidden">

      <button onClick={() => setOpen(true)}>
        <FiMenu size={28} />
      </button>

      <img
        src={nuceria}
        alt=""
        className="h-10 object-contain"
      />

      <div className="flex items-center gap-2 border border-black px-3 py-1">
        <FiPhone size={14} />
      </div>

    </div>

    {/* Desktop */}

    <div className="hidden lg:grid grid-cols-3 items-center">

      <p className="uppercase font-semibold tracking-[1.5px] text-xs">
        Get Your Drip Therapy Now!
      </p>

      <div className="flex justify-center">
        <img
          src={nuceria}
          alt=""
          className="h-12"
        />
      </div>

      <div className="flex flex-col items-end gap-2">

        <div className="border border-black px-4 py-1 text-[10px] uppercase font-semibold">
          IN-HOME DRIP-THERAPY
        </div>

        <div className="border border-black px-4 py-1 flex items-center gap-2">
          <FiPhone />
          <span className="text-xs font-semibold">
            (786) 933-9526
          </span>
        </div>

      </div>

    </div>

  </div>

  {/* Navbar Desktop */}

  <nav className="hidden lg:block border-t">
    <div className="max-w-7xl mx-auto">

      <ul className="flex justify-center items-center gap-12 py-4 uppercase font-semibold text-[13px]">

        <li>
          <NavLink to="/">Home</NavLink>
        </li>

        <li>
          <NavLink to="/formen">For Men</NavLink>
        </li>

        <li>
          <NavLink to="/forwomen">For Women</NavLink>
        </li>

        <li>
          <NavLink to="/products">Products</NavLink>
        </li>

      </ul>

    </div>
  </nav>
  <div
  className={`fixed top-0 left-0 w-72 h-screen bg-white shadow-xl z-50 transition-all duration-300 ${
    open ? "translate-x-0" : "-translate-x-full"
  }`}
>

  <div className="flex justify-between items-center p-5 border-b">

    <img
      src={nuceria}
      alt=""
      className="h-10"
    />

    <button onClick={() => setOpen(false)}>
      <FiX size={28} />
    </button>

  </div>

  <nav className="flex flex-col p-6 gap-6 uppercase font-semibold">

    <NavLink onClick={() => setOpen(false)} to="/">
      Home
    </NavLink>

    <NavLink onClick={() => setOpen(false)} to="/formen">
      For Men
    </NavLink>

    <NavLink onClick={() => setOpen(false)} to="/forwomen">
      For Women
    </NavLink>

    <NavLink onClick={() => setOpen(false)} to="/blog">
      Blog
    </NavLink>

  </nav>

</div>

{/* Overlay */}

{open && (
  <div
    onClick={() => setOpen(false)}
    className="fixed inset-0 bg-black/40 z-40 lg:hidden"
  />
)}

</header>
        </>
    )
}

export default Header2