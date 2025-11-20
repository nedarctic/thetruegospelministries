'use client';

import Image from "next/image";
import Link from "next/link";
import { urbanist } from "../fonts";
import { IoMenu, IoClose } from "react-icons/io5";
import * as motion from "motion/react-client"
import { useState } from "react";
import { AnimatePresence } from "motion/react";

export const Header = () => {

  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };
  
  return (
    <div className="flex items-center px-6 justify-between h-[120px] backdrop-blur bg-black/50 w-full gap-4 fixed top-0 z-50">

      {/* Logo */}
      <Link href={"/"}><Image alt="Menu logo" src="/truegospelwhitelogo.svg" width={80} height={80} className="p-2 border rounded-md border-md border-white bg-black/50"></Image></Link>

      {/* Mobile menu button */}
      <div className="flex lg:hidden"><IoMenu size={32} className="text-white" onClick={toggleMenu} /></div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            exit={{ opacity: 0, x: '100%' }}
            className="absolute top-0 left-0 w-full h-screen bg-black backdrop-blur flex flex-col items-center justify-center gap-4 lg:hidden"
          >
            <div className="absolute top-0 flex w-full items-center justify-end h-[120px] p-8"><IoClose size={32} onClick={toggleMenu} className="text-white" /></div>
            <div className="flex flex-col gap-4 items-center justify-center w-10/12">
              {/* <Link onClick={toggleMenu} href={"/"} className={`px-4 py-2 text-[10px] w-10/12 max-w-[250px] mr-2 border-2 border-white flex flex-col items-center justify-center rounded-sm text-white ${urbanist.className} font-extrabold`}>I'm New</Link> */}
              <Link onClick={toggleMenu} href={"/"} className={`px-4 py-2 text-[14px] text-white ${urbanist.className} font-extrabold`}>Home</Link>
              <Link onClick={toggleMenu} href={"/about"} className={`px-4 py-2 text-[14px] text-white ${urbanist.className} font-extrabold`}>About Us</Link>
              <Link onClick={toggleMenu} href={"/calendar"} className={`px-4 py-2 text-[14px] text-white ${urbanist.className} font-extrabold`}>Our Calendar</Link>
              <Link onClick={toggleMenu} href={"/staffandleaders"} className={`px-4 py-2 text-[14px] text-white ${urbanist.className} font-extrabold`}>Staff & Leaders</Link>
              {/* <Link onClick={toggleMenu} href={"/tithes"} className={`px-4 py-2 text-[10px] text-white ${urbanist.className} font-extrabold`}>Tithes & Offerings</Link> */}
              <Link onClick={toggleMenu} href={"/locations"} className={`px-4 py-2 text-[14px] text-white ${urbanist.className} font-extrabold`}>Locations</Link>
              {/* <Link onClick={toggleMenu} href={"/tithes"} className={`px-4 py-2 text-[10px] text-white ${urbanist.className} font-extrabold`}>Resources</Link> */}
              <Link onClick={toggleMenu} href={"/faqs"} className={`px-4 py-2 text-[14px] text-white ${urbanist.className} font-extrabold`}>FAQs</Link>
              <Link onClick={toggleMenu} href={"/contact"} className={`px-4 py-2 text-[14px] w-10/12 max-w-[250px] bg-white text-black flex flex-col items-center justify-center rounded-md ${urbanist.className} flex items-center justify-center font-extrabold ml-2`}>Contact Us</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>


      {/* Fixed navbar */}
      <div className="hidden lg:flex lg:justify-between gap-4">
        {/* <Link href={"/"} className={`px-4 py-2 text-[12px] mr-2 border-2 border-white rounded-sm text-white ${urbanist.className} font-extrabold`}>I'm New</Link> */}
        <Link href={"/"} className={`px-4 py-2 text-[14px] text-white ${urbanist.className} font-extrabold`}>Home</Link>
        <Link href={"/about"} className={`px-4 py-2 text-[14px] text-white ${urbanist.className} font-extrabold`}>About Us</Link>
        <Link href={"/calendar"} className={`px-4 py-2 text-[14px] text-white ${urbanist.className} font-extrabold`}>Our Calendar</Link>
        <Link href={"/staffandleaders"} className={`px-4 py-2 text-[14px] text-white ${urbanist.className} font-extrabold`}>Staff & Leaders</Link>
        {/* <Link href={"/tithes"} className={`px-4 py-2 text-[12px] text-white ${urbanist.className} font-extrabold`}>Tithes & Offerings</Link> */}
        <Link href={"/locations"} className={`px-4 py-2 text-[14px] text-white ${urbanist.className} font-extrabold`}>Locations</Link>
        {/* <Link href={"/tithes"} className={`px-4 py-2 text-[12px] text-white ${urbanist.className} font-extrabold`}>Resources</Link> */}
        <Link href={"/faqs"} className={`px-4 py-2 text-[14px] text-white ${urbanist.className} font-extrabold`}>FAQs</Link>
      </div>
      <Link href={"/contact"} className={`hidden lg:flex px-4 py-2 text-[14px] bg-white text-black rounded-md ${urbanist.className} flex flex-col items-center justify-center w-[120px] font-extrabold`}>Contact Us</Link>
    </div>
  );
}