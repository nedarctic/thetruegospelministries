'use client';

import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { poppins, urbanist } from "../fonts";
import { coreValues } from "../lib/data";
import { FaAngleLeft, FaAngleRight } from "react-icons/fa";

export const Carousel = () => {

  const [scrollIndex, setScrollIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);
  const cardWidth = 230;
  const gap = 16;
  const scrollStep = cardWidth + gap;
  const maxIndex = coreValues.length - visibleCount;

  useEffect(() => {
    const updateVisibleCount = () => {
      const width = window.innerWidth;
      if (width < 768) setVisibleCount(1);
      else if (width < 1024) setVisibleCount(2);
      else setVisibleCount(3);
    };

    updateVisibleCount();
    window.addEventListener("resize", updateVisibleCount);
    return () => window.removeEventListener("resize", updateVisibleCount);
  });

  
  useEffect(() => {
    setScrollIndex((prev) => Math.min(prev, maxIndex));
  }, [maxIndex, visibleCount]);

  const scrollLeft = () => {
    setScrollIndex((prev) => Math.max(prev - 1, 0));
  };

  const scrollRight = () => {
    setScrollIndex((prev) => Math.min(prev + 1, maxIndex));
  };

  return (
    <div className="w-full flex flex-col items-center justify-center bg-black lg:h-screen pt-10 lg:pt-20">
      {/* Container that clips overflow */}
      <div className="overflow-hidden" style={{ width: visibleCount * cardWidth + gap * (visibleCount - 1) }}>
        <motion.div
          className="flex gap-4"
          animate={{ x: -scrollIndex * scrollStep }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        >
          {coreValues.map((value, index) => (
            <div
              key={index}
              className="flex flex-col h-[380px] w-[230px] bg-white rounded-3xl shrink-0 p-6 items-start justify-between"
            >
              <div className="flex flex-col gap-4">
                <h3 className={`${poppins.className} text-md text-black font-bold mb-4`}>
                  {Object.keys(value)[0]}
                </h3>
                <p className={`${urbanist.className} text-sm text-black`}>
                  {Object.values(value)[0]}
                </p>
              </div>
              <p className={`${poppins.className} font-black text-black place-self-end text-6xl`}>
                0{index + 1}
              </p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll buttons below */}
      <div className="flex lg:place-self-start lg:ml-20 place-self-center gap-4 md:gap-6 mt-4 lg:mt-10">
        <button
          onClick={scrollLeft}
          className=" text-black rounded-md px-4 py-2 bg-white flex flex-col justify-center items-center shadow hover:scale-105 transition disabled:opacity-30"
          disabled={scrollIndex === 0}
        >
            <FaAngleLeft className="w-6 h-6 text-black" />
        </button>
        <button
          onClick={scrollRight}
          className="text-black rounded-md px-4 py-2 bg-white flex flex-col justify-center items-center shadow hover:scale-105 transition disabled:opacity-30"
          disabled={scrollIndex === maxIndex}
        >
          <FaAngleRight className="w-6 h-6 text-black" />
        </button>
      </div>
    </div>
  );
};
