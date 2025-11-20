'use client';

import { poppins, urbanist } from "./fonts";
import Link from "next/link";
import Image from "next/image";
import { PlanYourVisitModal } from "./components/PlanYourVisitModal";
import { useState } from "react";
import GetInvolvedModal from "./components/GetInvolvedModal";

export default function HomePage() {
  const [isPlanModalOpen, setIsPlanModalOpen] = useState(false);
  const [isGetInvolvedModalOpen, setIsGetInvolvedModalOpen] = useState(false);

  const togglePlanModal = () => {
    setIsPlanModalOpen(!isPlanModalOpen);
  }

  const toggleGetInvolvedModal = () => {
    setIsGetInvolvedModalOpen(!isGetInvolvedModalOpen)
  }

  return (
    <div className="flex flex-col items-center justify-center bg-black">

      {/* First frame */}
      <div
        className="flex flex-col items-center justify-end bg-cover bg-center h-screen max-h-[1080px] w-full bg-fixed"
        style={{ backgroundImage: "url('/herobg.jpg')" }}
      >

        {/* Hero Text */}
        <div className="flex flex-col gap-2 leading-none mb-20 w-10/12 md:w-1/2 lg:w-1/3">
          <p className={`${urbanist.className} font-light italic text-white md:text-[20px] sm:text-[16px] text-[14px] leading-none m-0`}>Welcome to</p>
          <p className={`${poppins.className} font-semibold text-white text-[48px] sm:text-[54px] md:text-[60px] leading-none m-0`}>True Gospel</p>
          <p className={`${poppins.className} font-semibold text-white text-[28px] sm:text-[32px] md:text-[40px] leading-none m-0`}>Ministries.</p>
          <div className="flex flex-col md:flex md:flex-row gap-4">
            <p className={`${urbanist.className} w-full md:w-[220px] text-[14px] sm:text-[16px] md:text-[18px] font-medium text-white leading-snug`}>We proclaim the True Gospel of Jesus Christ, rooted in Scripture, led by the Spirit & grounded in truth.</p>
            <div className="flex flex-col justify-center gap-2">
              <button onClick={togglePlanModal} className={`p-3 md:p-4 text-[12px] md:text-[14px] border-2 border-white rounded-sm text-white ${urbanist.className} font-extrabold flex flex-col justify-center items-center`}>Plan a Visit</button>
              <button onClick={toggleGetInvolvedModal} className={`p-3 md:p-4 text-[12px] md:text-[14px] border-2 border-white bg-white text-black rounded-md ${urbanist.className} font-extrabold flex flex-col justify-center items-center`}>Get Involved</button>
              {isPlanModalOpen && <PlanYourVisitModal isOpen={isPlanModalOpen} closeModal={togglePlanModal}/>}
              {isGetInvolvedModalOpen && <GetInvolvedModal isOpen={isGetInvolvedModalOpen} closeModal={toggleGetInvolvedModal}/>}
            </div>
          </div>
        </div>       
        

        {/* Next steps button */}
        {/* <Link href={'/'} className={`${urbanist.className} p-4 font-bold text-sm rounded-full bg-white text-black bottom-10 right-10 fixed`}>
          <p className="m-0">Next</p>
          <p className="m-0">Steps</p>
        </Link> */}
      </div>

      {/* Second frame */}
      <div className="flex flex-col items-center content-start lg:h-screen h-[700px] w-11/12 bg-black">

        <div className="px-4 py-8 md:py-20 w-11/12 h-full bg-white rounded-2xl md:rounded-4xl lg:flex lg:flex-row flex flex-col gap-20 items-center justify-center">

          <div className="lg:flex flex-col items-start justify-center hidden">
            <p className={`${urbanist.className} font-semibold text-xl sm:text-2xl md:text-4xl text-black`}>Step Into a Life</p>
            <p className={`${urbanist.className} font-extrabold text-4xl sm:text-6xl md:text-8xl text-black`}>ROOOTED</p>
            <p className={`${urbanist.className} font-semibold text-xl sm:text-2xl md:text-4xl text-black`}>In God&apos;s Word.</p>
          </div>
          <p className={`${urbanist.className} h-[100px] w-3/4 md:w-[350px] text-center flex flex-col items-center justify-center lg:hidden font-extrabold text-xl sm:text-2xl md:text-4xl text-black`}>Step Into a Life ROOTED in God&apos;s Word</p>

          <div className="flex flex-col items-center justify-center gap-8">
            <p className={`${urbanist.className} text-black font-semibold text-sm sm:text-md md:text-lg w-10/12 md:w-[350px]`}>At True Gospel Ministries, we are founded on the rock of God&apos;s Word, revealed by the Spirit and established in the one true faith of Jesus Christ, committed to keeping God&apos;s commandments.</p>
            <p className={`${urbanist.className} text-black font-semibold text-sm sm:text-md md:text-lg w-10/12 md:w-[350px]`}>Our church stands on a foundation unmoved by worldly ways, led by the Holy Ghost. We teach all to deny ungodliness and walk faithfully in the ways of God, the truth.</p>
            <Link href={"/about"} className={`${urbanist.className} place-self-center py-3 md:py-4 bg-black rounded-md text-[10px] sm:text-[12px] md:text-[14px] font-extrabold flex justify-center items-center w-10/12 md:w-[350px] text-white`}>About Us</Link>
          </div>

        </div>

      </div>

      {/* Third frame */}

      <div className="flex flex-col items-center justify-center lg:flex lg:flex-row w-10/12 h-full mt-10 lg:mt-20">

        <Image src={"/planyourvisitmobile.jpg"} alt={"Plan your visit image"} width={920} height={558} className="lg:hidden rounded-tr-2xl rounded-tl-2xl"></Image>

        <div className="flex flex-col w-full items-center justify-center gap-8">
          <p className={`${urbanist.className} font-black text-white text-3xl md:text-4xl mb-10`}>Plan Your Visit.</p>
          <p className={`${urbanist.className} text-white font-semibold text-md md:text-lg w-full lg:w-[350px]`}>Join us for a service and experience the presence of God through worship, the Word, and fellowship.</p>
          <p className={`${urbanist.className} text-white font-semibold text-md md:text-lg w-full lg:w-[350px]`}>We’re here to welcome you, walk with you, and help you grow in truth and faith.</p>
          <button onClick={togglePlanModal} className={`${urbanist.className} py-3 md:py-4 bg-white rounded-md text-[12px] md:text-[14px] font-extrabold flex justify-center items-center w-full lg:w-[350px] text-black`}>Plan Your Visit</button>
          {isPlanModalOpen && <PlanYourVisitModal isOpen={isPlanModalOpen} closeModal={togglePlanModal}/>}
        </div>

        <Image src={"/planyourvisit.jpg"} alt={"Plan your visit image"} width={520} height={658} className="hidden lg:flex rounded-4xl ml-auto"></Image>

      </div>

      {/* Fourth frame */}

      <div className="lg:flex lg:flex-row flex flex-col lg:items-start items-center justify-center mt-10 lg:mt-20 w-10/12 gap-8">

        <div className="flex flex-col items-center lg:items-start justify-center gap-2 lg:gap-14 lg:w-1/2 w-full">
          <Image src={"/ministrybehindmission.jpg"} alt={"Ministry behind the mission image"} width={920} height={128} className="rounded-2xl"></Image>

          <div className="min-h-[450px] w-full sm:min-w-[400px] flex flex-col gap-8 lg:mx-auto lg:items-start items-center justify-center">
            <p className={`${urbanist.className} font-black text-white text-xl sm:text-2xl lg:text-4xl w-full mb-10`}>The Ministry Behind the Mission.</p>
            <p className={`${urbanist.className} text-white font-semibold text-sm sm:text-md lg:text-lg w-full lg:w-[350px]`}>Meet the faithful servants leading with wisdom, humility, and the power of the Holy Spirit.</p>
            <p className={`${urbanist.className} text-white font-semibold text-sm sm:text-md lg:text-lg w-full lg:w-[350px]`}>Our ministry leaders are committed to shepherding the body of Christ with truth, love, and a heart for God’s people.</p>
            <Link href={"/staffandleaders"} className={`${urbanist.className} py-4 bg-white rounded-md text-[12px] lg:text-[14px] font-extrabold flex justify-center items-center w-full lg:w-3/4 text-black lg:mt-auto`}>Our Staff and Leaders</Link>
          </div>

        </div>

        <div className="flex flex-col lg:items-start items-center justify-center gap-2 lg:gap-14 lg:w-1/2 w-full">
          <Image src={"/stepintowhatgodisdoing.jpg"} alt={"Step into what God is doing image"} width={920} height={128} className="rounded-xl"></Image>

          <div className="min-h-[450px] w-full sm:min-w-[400px] flex flex-col gap-4 lg:mx-auto items-center lg:items-start justify-center">
            <p className={`${urbanist.className} font-black text-white w-full text-2xl lg:text-4xl mb-10`}>Step Into What God is Doing.</p>
            <p className={`${urbanist.className} text-white font-semibold text-md lg:text-lg w-full lg:w-[350px]`}>Stay connected to everything happening at True Gospel Ministries.</p>
            <p className={`${urbanist.className} text-white font-semibold text-md lg:text-lg w-full lg:w-[350px]`}>From powerful worship services to community events, our calendar keeps you informed and inspired.</p>
            <Link href={"/calendar"} className={`${urbanist.className} py-4 bg-white rounded-md text-[12px] lg:text-[14px] font-extrabold flex justify-center items-center w-full lg:w-3/4 text-black lg:mt-auto`}>Our Calendar</Link>
          </div>

        </div>

      </div>

      {/* Fifth Frame */}

      <div className="flex flex-col justify-center items-center lg:h-screen max-h-[1080px] w-10/12 mt-20">

        <div className="flex flex-col lg:flex lg:flex-row w-full h-full gap-20 items-center justify-center">

          <div className="flex flex-col items-center justify-center gap-8 w-full lg:w-1/2 h-1/2 lg:h-full">

            <p className={`${urbanist.className} font-black text-white text-2xl lg:text-4xl w-full mb-10`}>New Here? You Belong.</p>
            <p className={`${urbanist.className} text-white font-semibold text-md lg:text-lg w-full lg:w-[350px]`}>We know visiting a new church can be a big step. But you’re not alone, and you’re always welcome here.</p>
            <p className={`${urbanist.className} text-white font-semibold text-md lg:text-lg w-full lg:w-[350px]`}>Whether you&apos;re looking for prayer, fellowship, or just a place to grow, we’re here to help you find your next step.</p>
            <Link href={"/"} className={`${urbanist.className} py-3 lg:py-4 bg-white rounded-md text-[12px] lg:text-[14px] font-extrabold flex justify-center items-center w-full lg:w-[350px] text-black`}>Next Steps</Link>

          </div>

          <div className="flex flex-col items-center justify-center w-full lg:w-1/2 min-h-[400px] lg:h-full">
            <p className={`${urbanist.className} font-semibold text-4xl lg:text-7xl text-gray-600`}>You&apos;re <span className="text-white text-4xl lg:text-7xl underline">Truly</span></p>
            <p className={`${urbanist.className} font-extrabold text-white text-4xl lg:text-7xl underline`}>Welcome</p>
            <p className={`${urbanist.className} font-semibold text-4xl lg:text-7xl text-gray-600`}>Here.</p>
          </div>
        </div>

      </div>
    </div >
  );
}