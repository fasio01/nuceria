import React from 'react'
import head from "../assets/head.jpg";
import g1 from '../assets/G1.png'
import g2 from '../assets/G2.png'
import g3 from '../assets/G3.png'
import vector from '../assets/Vector.png'
import ellipse from '../assets/Ellipse.png'
const Products = () => {
  const process = [
            {
                id: 1,
                title: "Book Your Consultation",
                image: ellipse,
                text:"Several factors can cause hormone levels",
            },
            {
                id: 2,
                title: "Medical Consultation",
                image: ellipse,
                 text:"Several factors can cause hormone levels",
            },
            {
                id: 3,
                title: "Arrive At Your Appointment",
                image: ellipse,
                 text:"Several factors can cause hormone levels",
            },
            {
                id: 4,
                title: "Instantly Feel Better",
                image: ellipse,
                 text:"Several factors can cause hormone levels",
            },
                {
                id: 1,
                title: "Book Your Consultation",
                image: ellipse,
                text:"Several factors can cause hormone levels",
            },
            {
                id: 2,
                title: "Medical Consultation",
                image: ellipse,
                 text:"Several factors can cause hormone levels",
            },
            {
                id: 3,
                title: "Arrive At Your Appointment",
                image: ellipse,
                 text:"Several factors can cause hormone levels",
            },
            {
                id: 4,
                title: "Instantly Feel Better",
                image: ellipse,
                 text:"Several factors can cause hormone levels",
            },
                {
                id: 1,
                title: "Book Your Consultation",
                image: ellipse,
                text:"Several factors can cause hormone levels",
            },
            {
                id: 2,
                title: "Medical Consultation",
                image: ellipse,
                 text:"Several factors can cause hormone levels",
            },
            {
                id: 3,
                title: "Arrive At Your Appointment",
                image: ellipse,
                 text:"Several factors can cause hormone levels",
            },
            {
                id: 4,
                title: "Instantly Feel Better",
                image: ellipse,
                 text:"Several factors can cause hormone levels",
            },
        ];
  return (
    <>
      <div className="bg-cover bg-center bg-no-repeat h-50 flex items-center justify-center"
        style={{ backgroundImage: `url(${head})` }}>
<h1 className='text-center text-5xl text-white'>Our Services</h1>
      </div>
               <section className="py-14 lg:py-20 bg-white">
                <div className="max-w-7xl mx-auto px-5">

                    {/* Heading */}


                 

                    {/* Cards */}

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7 mt-12">

                        {process.map((item) => (
                            <div
                                key={item.id}
                                className="relative border border-[#5CBD9D] rounded-2xl shadow-[0_8px_15px_rgba(0,0,0,0.28)] px-6 pt-14 pb-8 flex flex-col items-center text-center"
                            >
                                {/* Number */}

                               

                                {/* Icon */}

                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-16 h-16 object-contain mb-6 "
                                />

                                {/* Title */}

                                <h3 className="text-[#5CBD9D] font-semibold text-lg leading-7">
                                    {item.title}
                                </h3>
                                <p>{item.text}</p>
                            </div>
                        ))}

                    </div>

                </div>
            </section>
    </>
  )
}

export default Products