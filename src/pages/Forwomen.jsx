import React from 'react'
import head from "../assets/head.jpg";
import rectangle96 from "../assets/Rectangle96.png";
import { FaHeart } from "react-icons/fa";
import img1 from '../assets/img1.png'
import img2 from '../assets/img2.png'
import img3 from '../assets/img3.png'
import img4 from '../assets/img4.png'
import unsplash1 from '../assets/unsplash1.png'
import unsplash2 from '../assets/unsplash2.png'
import unsplash3 from '../assets/unsplash3.png'
import msnbc from '../assets/msnbc.png'
import cnn from '../assets/cnn.png'
import fox from '../assets/fox.png'
import ocbs from '../assets/ocbs.png'
import buzz from '../assets/buzz.png'
import g1 from '../assets/G1.png'
import g2 from '../assets/G2.png'
import g3 from '../assets/G3.png'
import vector from '../assets/Vector.png'
const Forwomen = () => {
    const products = [
        {
            id: 1,
            image: img1,
            title: "Fat Loss Handbook",
            subtitle: "By Dr. Joy",
            price: "$1,500",
            oldPrice: "$3,000",
        },
        {
            id: 2,
            image: img2,
            title: "Endolift Laser Skin",
            subtitle: "Tightening Procedure",
            price: "$3,300",
            oldPrice: "$3,500",
        },
        {
            id: 3,
            image: img3,
            title: "Basic Hair Loss Test",
            subtitle: "(Pre-Finasteride Blood Panel)",
            price: "$400",
            oldPrice: "$450",
        },
        {
            id: 4,
            image: img4,
            title: "Comprehensive Female",
            subtitle: "Hormone Panel",
            price: "$350",
            oldPrice: "$400",
        },
    ];
      const process = [
            {
                id: 1,
                title: "Book Your Consultation",
                image: g1,
            },
            {
                id: 2,
                title: "Medical Consultation",
                image: vector,
            },
            {
                id: 3,
                title: "Arrive At Your Appointment",
                image: g2,
            },
            {
                id: 4,
                title: "Instantly Feel Better",
                image: g3,
            },
        ];
    return (
        <>
            <section
                className="bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url(${head})` }}
            >
                <div className="max-w-7xl mx-auto px-5 sm:px-6 py-12 lg:py-16">

                    <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">

                        {/* Left Image */}

                        <div className="flex justify-center lg:justify-start">
                            <img
                                src={rectangle96}
                                alt="Hormone Therapy"
                                className="w-full max-w-[500px] object-cover"
                            />
                        </div>

                        {/* Right Content */}

                        <div className="text-white">

                            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold uppercase leading-tight">
                                Hormone Replacement Therapy
                                <br />
                                (HRT) For Men
                            </h2>

                            <p className="mt-5 text-sm sm:text-[15px] leading-6 text-white max-w-[560px]">
                                As a result of aging, disease or lifestyle your hormone
                                levels will begin to decline, your time you will
                                experience unwanted symptoms of hormonal imbalance such
                                as adrenal fatigue, thyroid disorder, peri-menopause,
                                menopause, male andropause, low testosterone, estrogen
                                levels, or progesterone deficiencies—just to name a few.
                                With the help of Bio-Identical Hormone Therapy you will
                                restore your levels back to your youthful years.
                            </p>

                            <button className="mt-7 bg-white text-black font-bold text-sm px-6 py-3 rounded-sm shadow-md hover:bg-gray-100 transition">
                                Schedule a Conversation
                            </button>

                        </div>

                    </div>

                </div>
            </section>
            <section className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-5">

                    {/* Heading */}

                    <h2 className="text-3xl lg:text-[42px] font-extrabold uppercase text-[#3b3b3b] mb-10">
                        Popular Products
                    </h2>

                    {/* Cards */}

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

                        {products.map((item) => (

                            <div
                                key={item.id}
                                className="group"
                            >

                                {/* Image */}

                                <div className="relative overflow-hidden rounded-t-2xl">

                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        className="w-full h-[210px] object-cover duration-300 group-hover:scale-105"
                                    />

                                    <button className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#5A55D6] text-white flex items-center justify-center">
                                        <FaHeart size={14} />
                                    </button>

                                </div>

                                {/* Content */}

                                <div className="bg-white">

                                    <div className="px-2 pt-3">

                                        <h3 className="font-semibold text-[15px] leading-5">
                                            {item.title}
                                        </h3>

                                        <p className="text-[12px] text-gray-500 mt-1">
                                            {item.subtitle}
                                        </p>

                                    </div>

                                    <div className="flex justify-between items-center mt-4">

                                        <div className="px-2">

                                            <span className="font-bold text-[22px]">
                                                {item.price}
                                            </span>

                                            <span className="text-gray-500 line-through ml-3">
                                                {item.oldPrice}
                                            </span>

                                        </div>

                                        <button className="bg-[#35389E] hover:bg-[#2c2f84] text-white text-xs font-semibold px-5 py-3 transition">
                                            Buy Now
                                        </button>

                                    </div>

                                </div>

                            </div>

                        ))}

                    </div>

                </div>
            </section>
            <section className='max-w-7xl mx-auto py-10 px-6'>
                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 justify-items-center'>
                    <img src={unsplash1} alt="" />
                    <img src={unsplash2} alt="" />
                    <img src={unsplash3} alt="" />
                </div>
            </section>
            <section className="py-14 lg:py-20 bg-white">
                <div className="max-w-7xl mx-auto px-5">

                    {/* Heading */}
                    <h2 className="text-center text-2xl md:text-3xl font-bold text-[#3B3B46] mb-8">
                        Featured on
                    </h2>

                    {/* Logos */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 border border-gray-300">

                        <div className="flex items-center justify-center h-24 border border-gray-300 -m-px">
                            <img
                                src={msnbc}
                                alt="MSNBC"
                                className="max-w-[120px] object-contain"
                            />
                        </div>

                        <div className="flex items-center justify-center h-24 border border-gray-300 -m-px">
                            <img
                                src={cnn}
                                alt="CNN"
                                className="max-w-[120px] object-contain"
                            />
                        </div>

                        <div className="flex items-center justify-center h-24 border border-gray-300 -m-px">
                            <img
                                src={fox}
                                alt="Fox News"
                                className="max-w-[120px] object-contain"
                            />
                        </div>

                        <div className="flex items-center justify-center h-24 border border-gray-300 -m-px">
                            <img
                                src={ocbs}
                                alt="CBS"
                                className="max-w-[120px] object-contain"
                            />
                        </div>

                        <div className="flex items-center justify-center h-24 border border-gray-300 -m-px">
                            <img
                                src={buzz}
                                alt="BuzzFeed"
                                className="max-w-[120px] object-contain"
                            />
                        </div>

                    </div>

                </div>
            </section>
              <section className="py-14 lg:py-20 bg-white">
                <div className="max-w-7xl mx-auto px-5">

                    {/* Heading */}

                    <p className="text-center text-sm text-[#333] mb-1">
                        Nuceria is here for your convenience
                    </p>

                    <h2 className="text-center text-4xl md:text-5xl font-extrabold uppercase text-[#111]">
                        Our Simple Process
                    </h2>

                    {/* Cards */}

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7 mt-12">

                        {process.map((item) => (
                            <div
                                key={item.id}
                                className="relative bg-[#3B3B3B] rounded-2xl shadow-[0_8px_15px_rgba(0,0,0,0.28)] px-6 pt-14 pb-8 flex flex-col items-center text-center"
                            >
                                {/* Number */}

                                <div className="absolute -top-5 w-14 h-14 rounded-full bg-[#5CBD9D] border-4 border-white flex items-center justify-center text-white font-bold text-3xl shadow-md">
                                    {item.id}
                                </div>

                                {/* Icon */}

                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-16 h-16 object-contain mb-6"
                                />

                                {/* Title */}

                                <h3 className="text-white font-semibold text-lg leading-7">
                                    {item.title}
                                </h3>
                            </div>
                        ))}

                    </div>

                </div>
            </section>
        </>
    )
}

export default Forwomen