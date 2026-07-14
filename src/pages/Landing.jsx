import React from 'react'
import rectangle from '../assets/Rectangle5.png'
import layer1 from '../assets/Layer1.png'
import layer2 from '../assets/Layer2.png'
import layer3 from '../assets/Layer3.png'
import group from '../assets/group.png'
import layer4 from '../assets/Layer4.png'
import layer5 from '../assets/Layer5.png'
import layer6 from '../assets/Layer6.png'
import layer7 from '../assets/Layer7.png'
import layer8 from '../assets/Layer8.png'
import doctor from '../assets/doctor.png'
import { FaCheckCircle } from "react-icons/fa";
import g1 from '../assets/G1.png'
import g2 from '../assets/G2.png'
import g3 from '../assets/G3.png'
import vector from '../assets/Vector.png'
import depth1 from '../assets/Depth1.png'
import depth2 from '../assets/Depth2.png'
import depth3 from '../assets/Depth3.png'
import depth4 from '../assets/Depth4.png'
import image25 from '../assets/image25.png'
import img1 from '../assets/img1.png'
import img2 from '../assets/img2.png'
import img3 from '../assets/img3.png'
import img4 from '../assets/img4.png'
import {
    FaShieldAlt,
    FaHeartbeat,
    FaTint,
    FaUserShield,
} from "react-icons/fa";
import { FaHeart } from "react-icons/fa";
import lip from '../assets/lip.png'
import pdo from '../assets/pdo.png'
import { FaStar } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { FaPlay } from "react-icons/fa";
import unsplash1 from '../assets/unsplash1.png'
import unsplash2 from '../assets/unsplash2.png'
import unsplash3 from '../assets/unsplash3.png'
const services = [
    {
        id: 1,
        title: "AGING/BEAUTY",
        image: group,
    },
    {
        id: 2,
        title: "SICKNESS",
        image: layer4,
    },
    {
        id: 3,
        title: "HANGOVER",
        image: layer5,
    },
    {
        id: 4,
        title: "ATHLETICS",
        image: layer6,
    },
    {
        id: 5,
        title: "ENERY BOOST",
        image: layer7,
    },
    {
        id: 6,
        title: " ",
        image: layer8,
    },
];

const features = [
    "We'll schedule a medical consultation",
    "We'll assign a certified & highly trained nurse for you",
    "We'll provide only premium quality ingredients",
];

const reasons = [
    {
        id: 1,
        title: "Cure Your Hangover",
        icon: <FaShieldAlt />,
    },
    {
        id: 2,
        title: "Boost Your Immunity",
        icon: <FaHeartbeat />,
    },
    {
        id: 3,
        title: "Quick Rehydration",
        icon: <FaTint />,
    },
    {
        id: 4,
        title: "Nutrients Straight to Your Body",
        icon: <FaUserShield />,
    },
    {
        id: 5,
        title: "& Many More",
        icon: <FaCheckCircle />,
    },
];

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

const reviews = [
    {
        id: 1,
        name: "Natasha Vives",
        avatar: "N",
        color: "bg-[#5968B3]",
        review:
            "Had an amazing experience with Alejandra. Called for an appointment for an IV in the morning and was able to get in for the afternoon. Feeling a little under the weather. So happy with the customer service and professionalism of this place. 10/10 recommend.",
        time: "3 months ago",
    },
    {
        id: 2,
        name: "Monica Cavazos",
        avatar: "M",
        color: "bg-[#5AA383]",
        review:
            "Extraordinary clinic! Super knowledgeable staff who treat you so lovingly while explaining the entire procedure step by step and caring for you are feeling every step of the way Samantha and Lissette are simply extraordinary!",
        time: "2 months ago",
    },
    {
        id: 3,
        name: "Laura Morales",
        avatar: "N",
        color: "bg-[#5968B3]",
        review:
            "Excellent place, with great treatments, if you ever want change your life quality go to Nuceria, thanks Yailenin, thanks Alejandra, thanks Marlen, excellent service ❤️",
        time: "3 months ago",
    },
];

// const testimonials = [
//   {
//     id: 1,
//     name: "Mariya",
//     image: image1,
//   },
//   {
//     id: 2,
//     name: "Marco Fraga",
//     image: image2,
//   },
//   {
//     id: 3,
//     name: "Nicole",
//     image: image3,
//   },
// ];

const Landing = () => {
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
            <div className='px-6 py-10'>
                <section
                    className="bg-cover bg-center bg-no-repeat"
                    style={{
                        backgroundImage: `url(${rectangle})`,
                    }}
                >
                    <div className="max-w-7xl mx-auto px-5 lg:px-8 py-10 lg:py-16">
                        <div className="grid lg:grid-cols-[1fr_380px] gap-10 items-center">
                            {/* Left */}
                            <div className="text-white">
                                <h1 className="text-[32px] lg:text-[40px] leading-[1.08] font-semibold max-w-[650px]">
                                    Why Wait? Get Today
                                  
                                    Drip Therapy Today.
                                </h1>

                                <div className="w-44 h-[2px] bg-white/50 mt-5 mb-8"></div>

                                <div className="space-y-3">
                                    <div className="flex items-center gap-3">
                                        <img
                                            src={layer1}
                                            alt=""
                                            className="w-7 h-7 object-contain"
                                        />
                                        <p className="text-[20px] font-semibold">
                                            Perform better with faster recoveries
                                        </p>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <img
                                            src={layer2}
                                            alt=""
                                            className="w-7 h-7 object-contain"
                                        />
                                        <p className="text-[20px] font-semibold">
                                            Immune boosting benefits
                                        </p>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <img
                                            src={layer3}
                                            alt=""
                                            className="w-7 h-7 object-contain"
                                        />
                                        <p className="text-[20px] font-semibold">
                                            Anti-Aging benefits
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Right Form */}
                            <div className="flex justify-center lg:justify-end">
                                <div className="bg-white w-full max-w-[355px] shadow-[0_10px_25px_rgba(0,0,0,0.25)] px-7 py-6">
                                    <h2 className="text-center text-[24px] font-bold text-[#2F2F2F] mb-6">
                                        Schedule a Conversation
                                    </h2>

                                    <form className="space-y-3">
                                        <input
                                            type="text"
                                            placeholder="Your Full Name"
                                            className="w-full h-11 border border-gray-400 px-3 text-sm outline-none"
                                        />

                                        <input
                                            type="email"
                                            placeholder="user@company.com"
                                            className="w-full h-11 border border-gray-400 px-3 text-sm outline-none"
                                        />

                                        <input
                                            type="text"
                                            placeholder="Contact Number"
                                            className="w-full h-11 border border-gray-400 px-3 text-sm outline-none"
                                        />

                                        <select className="w-full h-11 border border-gray-400 px-3 text-sm outline-none">
                                            <option>How did you here about us?</option>
                                        </select>

                                        <button className="w-full h-12 bg-(--purple-color) text-white uppercase text-sm font-bold hover:bg-[#163ebf] transition">
                                            Request Appointment
                                        </button>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
            <section className="bg-white py-10 lg:py-14">
                <div className="max-w-7xl mx-auto px-5">

                    <h2 className="text-center text-3xl md:text-5xl font-extrabold uppercase tracking-wide text-[#111]">
                        A Better You.
                    </h2>

                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-y-10 gap-x-6 mt-10">

                        {services.map((item) => (
                            <div
                                key={item.id}
                                className="flex flex-col items-center text-center"
                            >
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-20 h-20 lg:w-24 lg:h-24 object-contain"
                                />

                                {item.title && (
                                    <h3 className="mt-4 text-[14px] font-extrabold uppercase tracking-wide text-[#111]">
                                        {item.title}
                                    </h3>
                                )}
                            </div>
                        ))}

                    </div>
                </div>
            </section>

            <section className="py-14 lg:py-20 bg-white">
                <div className="max-w-7xl mx-auto px-6">

                    <div className="grid lg:grid-cols-2 gap-14 items-center">

                        {/* Left Side (Single Image) */}
                        <div className="flex justify-center">
                            <img
                                src={doctor}
                                alt="About Nuceria"
                                className="w-full max-w-[620px] object-contain"
                            />
                        </div>

                        {/* Right Side */}
                        <div>

                            <p className="uppercase tracking-[2px] font-bold text-sm mb-3">
                                GET THE BEST RESULTS
                            </p>

                            <h2 className="text-4xl lg:text-[56px] font-extrabold uppercase leading-none mb-5">
                                ABOUT NUCERIA
                            </h2>

                            <p className="text-[#333] text-lg leading-7 mb-8">
                                At Nuceria Health, we are dedicated to providing our
                                patients with the tools they need to feel like their
                                young selves again. As an anti-aging wellness center,
                                we offer a personalized approach to enhance your unique
                                lifestyle. Depending on your desired results, we can
                                create a wellness program for you.
                            </p>

                            <div className="space-y-5">
                                {features.map((item, index) => (
                                    <div
                                        key={index}
                                        className="flex items-start gap-3"
                                    >
                                        <FaCheckCircle
                                            className="text-(--purple-color) mt-1 shrink-0"
                                            size={22}
                                        />

                                        <p className="text-[16px] leading-7">
                                            {item}
                                        </p>
                                    </div>
                                ))}
                            </div>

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
                                className="relative bg-(--purple-color) rounded-2xl shadow-[0_8px_15px_rgba(0,0,0,0.28)] px-6 pt-14 pb-8 flex flex-col items-center text-center"
                            >
                                {/* Number */}

                                <div className="absolute -top-5 w-14 h-14 rounded-full bg-(--purple-color) border-4 border-white flex items-center justify-center text-white font-bold text-3xl shadow-md">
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

            <section className='max-w-7xl mx-auto py-10 px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 justify-items-center gap-4'>
                <img src={depth1} className='w-full' alt="" />
                <img src={depth2} className='w-full' alt="" />
                <img src={depth3} className='w-full' alt="" />
                <img src={depth4} className='w-full' alt="" />
            </section>

            <section className="py-16 lg:py-24 overflow-hidden bg-white">
                <div className="max-w-7xl mx-auto px-5">

                    <div className="grid lg:grid-cols-[1.15fr_.85fr] items-center gap-12">

                        {/* Left */}

                        <div className="bg-white shadow-[0_8px_18px_rgba(0,0,0,.18)] rounded-sm px-8 lg:px-12 py-10 lg:py-12 z-10">

                            <p className="uppercase text-[14px] lg:text-[16px] font-bold tracking-wide text-[#111]">
                                A Healthy Life Awaits
                            </p>

                            <h2 className="mt-3 text-[#34379D] font-extrabold uppercase leading-none text-4xl md:text-5xl lg:text-[58px]">
                                Reasons Why You Should
                                <br />
                                Use IV Therapy
                            </h2>

                            <div className="mt-8 space-y-5">

                                {reasons.map((item) => (
                                    <div
                                        key={item.id}
                                        className="flex items-center gap-4"
                                    >
                                        <span className="text-[#34379D] text-2xl">
                                            {item.icon}
                                        </span>

                                        <p className="font-semibold text-lg lg:text-xl text-[#111]">
                                            {item.title}
                                        </p>
                                    </div>
                                ))}

                            </div>

                        </div>

                        {/* Right */}

                        <div className="flex justify-center lg:justify-end lg:-ml-20">

                            <img
                                src={image25}
                                alt=""
                                className="w-full max-w-[430px] lg:max-w-[470px] object-contain"
                            />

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

            <section className="py-16 lg:py-20 bg-white">
                <div className="max-w-7xl mx-auto px-5">

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">

                        {/* Image 1 */}
                        <div className="overflow-hidden">
                            <img
                                src={lip}
                                alt="Lip Fillers Before After"
                                className="w-full h-auto object-cover transition duration-300 hover:scale-105"
                            />
                        </div>

                        {/* Image 2 */}
                        <div className="overflow-hidden">
                            <img
                                src={pdo}
                                alt="PDO Thread Lift Before After"
                                className="w-full h-auto object-cover transition duration-300 hover:scale-105"
                            />
                        </div>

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

            <section className="py-16 lg:py-20 bg-white">
                <div className="max-w-7xl mx-auto px-5">

                    {/* Heading */}

                    <h2 className="text-3xl md:text-4xl font-bold text-[#373737] mb-10">
                        What our patients say about us
                    </h2>

                    {/* Cards */}

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                        {reviews.map((item) => (
                            <div
                                key={item.id}
                                className="border border-gray-400 rounded-2xl px-6 py-6 text-center"
                            >
                                {/* Avatar */}

                                <div
                                    className={`w-11 h-11 mx-auto rounded-full ${item.color} text-white flex items-center justify-center font-semibold text-lg`}
                                >
                                    {item.avatar}
                                </div>

                                {/* Name */}

                                <h3 className="font-bold mt-4 text-[18px]">
                                    {item.name}
                                </h3>

                                {/* Review */}

                                <p className="text-[13px] text-[#444] leading-5 mt-4 min-h-[120px]">
                                    {item.review}
                                </p>

                                {/* Stars */}

                                <div className="flex justify-center gap-1 mt-4">
                                    {[...Array(5)].map((_, i) => (
                                        <FaStar
                                            key={i}
                                            className="text-[#F6B500]"
                                            size={15}
                                        />
                                    ))}
                                </div>

                                {/* Footer */}

                                <div className="flex justify-center items-center gap-2 mt-4 text-sm text-gray-500">
                                    <span>{item.time}</span>
                                    <FcGoogle size={18} />
                                </div>
                            </div>
                        ))}

                    </div>

                    {/* Bottom Rating */}

                    <div className="flex flex-wrap justify-center items-center gap-3 mt-10">

                        <span className="text-3xl font-medium">
                            5.0
                        </span>

                        <div className="flex gap-1">
                            {[...Array(5)].map((_, i) => (
                                <FaStar
                                    key={i}
                                    className="text-[#F6B500]"
                                    size={18}
                                />
                            ))}
                        </div>

                        <span className="text-[17px] text-[#333]">
                            293 Google reviews
                        </span>

                    </div>

                </div>
            </section>

            <section className="bg-(--purple-color)   py-10 lg:py-14">
                <div className="max-w-7xl mx-auto px-5">

                    <div className="flex flex-col items-center text-center">

                        {/* Heading */}

                        <h2 className="text-white text-3xl sm:text-4xl lg:text-[56px] font-extrabold uppercase leading-tight">
                            Get The Boost You Need.
                        </h2>

                        {/* Subtitle */}

                        <p className="mt-3 text-white/90 text-base sm:text-lg lg:text-[24px] font-medium">
                            Are you too sick, tired, jet-lagged, or hungover to move?
                        </p>

                        {/* Button */}

                        <button className="mt-7 bg-white text-(--purple-color) font-bold text-sm lg:text-base px-8 lg:px-10 py-3 rounded-md shadow-md hover:bg-gray-100 transition duration-300">
                            Take The First Steps To Get Started
                        </button>

                    </div>

                </div>
            </section>
<h1 className='text-center py-8'>Copyright © 2022 All Rights Reserved Nuceria Health.</h1>

        </>
    )
}

export default Landing